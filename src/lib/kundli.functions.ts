import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { BirthSchema, StoreEntrySchema } from "./kundli.shared";
import { generateReport, TIERS } from "@/utils/astrologyEngine";

function orderNumber(prefix: string) {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

/** Create a Razorpay order for the selected tier. */
export const createPaymentOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => BirthSchema.parse(d))
  .handler(async ({ data }) => {
    const keyId = process.env["RAZORPAY_KEY_ID"];
    const keySecret = process.env["RAZORPAY_KEY_SECRET"];
    if (!keyId || !keySecret) throw new Error("Payment gateway is not configured.");

    const amount = TIERS[data.tier].price;
    const receipt = orderNumber("SDR");

    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      },
      body: JSON.stringify({
        amount: amount * 100,
        currency: "INR",
        receipt,
        notes: { name: data.name, phone: data.phone, tier: data.tier },
      }),
    });
    if (!res.ok) {
      const t = await res.text();
      console.error("razorpay order failed", res.status, t.slice(0, 300));
      throw new Error("Could not start payment. Please try again.");
    }
    const order = (await res.json()) as { id: string; amount: number };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("kundli_orders").insert({
      order_no: receipt,
      channel: "online",
      tier: data.tier,
      amount,
      full_name: data.name,
      gender: data.gender || null,
      dob: data.dob,
      birth_time: data.tob,
      birth_place: data.place,
      phone: data.phone,
      email: data.email || null,
      payment_mode: "razorpay",
      payment_status: "pending",
      razorpay_order_id: order.id,
    });

    return { keyId, orderId: order.id, amount: order.amount, orderNo: receipt };
  });

/** Verify the Razorpay signature, mark paid, and return the full report. */
export const verifyPaymentAndGenerate = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        razorpay_order_id: z.string().min(4).max(80),
        razorpay_payment_id: z.string().min(4).max(80),
        razorpay_signature: z.string().min(10).max(200),
        orderNo: z.string().min(4).max(60),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const keySecret = process.env["RAZORPAY_KEY_SECRET"];
    if (!keySecret) throw new Error("Payment gateway is not configured.");

    const { createHmac, timingSafeEqual } = await import("crypto");
    const expected = createHmac("sha256", keySecret)
      .update(`${data.razorpay_order_id}|${data.razorpay_payment_id}`)
      .digest("hex");
    const a = Buffer.from(expected);
    const b = Buffer.from(data.razorpay_signature);
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      throw new Error("Payment verification failed.");
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("kundli_orders")
      .select("*")
      .eq("order_no", data.orderNo)
      .eq("razorpay_order_id", data.razorpay_order_id)
      .maybeSingle();
    if (error || !row) throw new Error("Order not found.");

    const report = generateReport({
      name: row.full_name,
      gender: row.gender ?? "",
      dob: row.dob,
      tob: row.birth_time ?? "12:00",
      place: row.birth_place ?? "",
      tier: row.tier as "basic" | "advance" | "expert",
    });

    await supabaseAdmin
      .from("kundli_orders")
      .update({
        payment_status: "paid",
        razorpay_payment_id: data.razorpay_payment_id,
        report: JSON.parse(JSON.stringify(report)),
      })
      .eq("id", row.id);

    return { report, orderNo: row.order_no };
  });

/* ------------------------- Store counter ------------------------- */

function checkPin(pin: string) {
  const real = process.env["STORE_ADMIN_PIN"];
  if (!real) throw new Error("Counter PIN is not configured.");
  if (pin !== real) throw new Error("Invalid PIN. Access denied.");
}

export const storeLogin = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        pin: z.string().trim().min(4).max(12),
        storeId: z.string().trim().min(1).max(40),
        operator: z.string().trim().min(2).max(60),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    await new Promise((r) => setTimeout(r, 400)); // light brute-force friction
    checkPin(data.pin);
    return { ok: true as const, storeId: data.storeId, operator: data.operator };
  });

/** Cash-counter order: bypasses the gateway, logs to the ledger, returns the report. */
export const storeCreateOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => StoreEntrySchema.parse(d))
  .handler(async ({ data }) => {
    checkPin(data.pin);
    const amount = TIERS[data.tier].price;
    const orderNo = orderNumber("CTR");
    const report = generateReport({
      name: data.name,
      gender: data.gender,
      dob: data.dob,
      tob: data.tob,
      place: data.place,
      tier: data.tier,
    });

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("kundli_orders").insert({
      order_no: orderNo,
      channel: "store",
      tier: data.tier,
      amount,
      full_name: data.name,
      gender: data.gender || null,
      dob: data.dob,
      birth_time: data.tob,
      birth_place: data.place,
      phone: data.phone,
      email: data.email || null,
      payment_mode: data.paymentMode,
      payment_status: "paid",
      store_id: data.storeId,
      operator_name: data.operator,
      report: JSON.parse(JSON.stringify(report)),
    });
    if (error) throw new Error("Could not save the counter order.");

    return { report, orderNo, amount };
  });

export const storeDashboard = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ pin: z.string().trim().min(4).max(12), storeId: z.string().trim().max(40) }).parse(d),
  )
  .handler(async ({ data }) => {
    checkPin(data.pin);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date();
    since.setHours(0, 0, 0, 0);

    const { data: today } = await supabaseAdmin
      .from("kundli_orders")
      .select("id, order_no, full_name, tier, amount, payment_mode, channel, created_at")
      .gte("created_at", since.toISOString())
      .order("created_at", { ascending: false });

    const { data: recent } = await supabaseAdmin
      .from("kundli_orders")
      .select("id, order_no, full_name, phone, tier, amount, payment_mode, channel, created_at")
      .order("created_at", { ascending: false })
      .limit(30);

    const rows = today ?? [];
    const cash = rows
      .filter((r) => r.payment_mode === "cash")
      .reduce((a, r) => a + (r.amount ?? 0), 0);
    const total = rows.reduce((a, r) => a + (r.amount ?? 0), 0);

    return {
      todayCash: cash,
      todayTotal: total,
      todayCount: rows.length,
      storeCount: rows.filter((r) => r.channel === "store").length,
      onlineCount: rows.filter((r) => r.channel === "online").length,
      recent: recent ?? [],
    };
  });

/** Re-print a past order: returns the stored report. */
export const storeReprint = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({ pin: z.string().trim().min(4).max(12), orderNo: z.string().trim().min(4).max(60) })
      .parse(d),
  )
  .handler(async ({ data }) => {
    checkPin(data.pin);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row } = await supabaseAdmin
      .from("kundli_orders")
      .select("order_no, report")
      .eq("order_no", data.orderNo)
      .maybeSingle();
    if (!row?.report) throw new Error("No stored report found for that order.");
    return { orderNo: row.order_no, report: row.report };
  });
