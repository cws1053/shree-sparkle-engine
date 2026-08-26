import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ShieldCheck, Truck, BadgeCheck, Lock } from "lucide-react";

import { SiteNav, SiteFooter } from "@/components/site-nav";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Secure Checkout — Shree Dev Ratna" },
      {
        name: "description",
        content:
          "Complete your order of certified natural gemstones and original Rudraksha with free insured shipping across India.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

type Form = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
  payment: "whatsapp" | "upi" | "cod";
};

const EMPTY: Form = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  notes: "",
  payment: "whatsapp",
};

const STEPS = ["Contact", "Delivery", "Review"] as const;

const PAYMENTS: { id: Form["payment"]; label: string; hint: string }[] = [
  { id: "whatsapp", label: "Confirm on WhatsApp", hint: "Our gemologist verifies stock & sends a payment link" },
  { id: "upi", label: "UPI / Bank Transfer", hint: "We share UPI ID after order confirmation" },
  { id: "cod", label: "Cash on Delivery", hint: "Available on orders under ₹25,000" },
];

function CheckoutPage() {
  const { items, subtotal, count, clear } = useCart();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [placed, setPlaced] = useState(false);

  useEffect(() => setMounted(true), []);

  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const contactOk = form.name.trim().length > 1 && /^[0-9+\-\s]{10,15}$/.test(form.phone.trim());
  const deliveryOk =
    form.address.trim().length > 5 && form.city.trim().length > 1 && /^[0-9]{6}$/.test(form.pincode.trim());

  const orderText = useMemo(() => {
    const lines = items.map((i, idx) => {
      const v = i.variant;
      const opts = v
        ? ` [${[v.setting, v.metal, v.ringSize && `Ring size ${v.ringSize}`].filter(Boolean).join(" · ")}]`
        : "";
      return `${idx + 1}. ${i.title}${opts} × ${i.qty} — ${formatPrice((i.price ?? 0) * i.qty)}`;
    });
    return encodeURIComponent(
      `🕉 New Order — Shree Dev Ratna\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(subtotal)}\n\nName: ${form.name}\nPhone: ${form.phone}${form.email ? `\nEmail: ${form.email}` : ""}\nAddress: ${form.address}, ${form.city}, ${form.state} - ${form.pincode}\nPayment: ${PAYMENTS.find((p) => p.id === form.payment)?.label}${form.notes ? `\nNotes: ${form.notes}` : ""}`,
    );
  }, [items, subtotal, form]);

  const placeOrder = () => {
    window.open(`https://wa.me/919664593780?text=${orderText}`, "_blank", "noopener");
    setPlaced(true);
    clear();
  };

  if (mounted && !placed && items.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <SiteNav />
        <div className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-5 pt-28 text-center">
          <div>
            <p className="font-display text-3xl text-gold-gradient">Your cart is empty</p>
            <p className="mt-3 text-muted-foreground">Add a ratna or rudraksha to begin checkout.</p>
            <Link
              to="/shop"
              className="mt-6 inline-block rounded-full bg-[image:var(--gradient-gold)] px-8 py-3 text-xs uppercase tracking-widest text-ink"
            >
              Explore Collection
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  if (placed) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <SiteNav />
        <div className="mx-auto grid min-h-[70vh] max-w-2xl place-items-center px-5 pt-28 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-gold/40 bg-gold/10">
              <CheckCircle2 className="h-12 w-12 text-gold" />
            </div>
            <h1 className="mt-6 font-display text-4xl text-gold-gradient">Order Placed 🙏</h1>
            <p className="mt-3 text-muted-foreground">
              Thank you {form.name.split(" ")[0] || "ji"} — our gemologist will confirm your order on
              WhatsApp within a few minutes and share the payment details.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="rounded-full bg-[image:var(--gradient-gold)] px-8 py-3 text-xs uppercase tracking-widest text-ink"
              >
                Continue Shopping
              </Link>
              <a
                href="tel:919664593780"
                className="rounded-full border border-gold/40 px-8 py-3 text-xs uppercase tracking-widest text-gold-soft hover:bg-gold/10"
              >
                ☎ Call Us
              </a>
            </div>
          </motion.div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-gold/25 bg-surface/40 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-gold/60 focus:ring-2 focus:ring-gold/20";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <section className="relative pb-28 pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.35_0.14_60/.25),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-4 md:px-8">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">Secure Checkout</p>
            <h1 className="mt-2 font-display text-4xl md:text-5xl">
              <span className="text-gold-gradient">Complete your Sankalp</span>
            </h1>
          </div>

          {/* Stepper */}
          <div className="mx-auto mt-8 flex max-w-md items-center">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 items-center last:flex-none">
                <button
                  onClick={() => i < step && setStep(i)}
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-xs font-medium transition ${
                    i <= step
                      ? "border-gold bg-[image:var(--gradient-gold)] text-ink"
                      : "border-gold/25 text-gold/50"
                  }`}
                >
                  {i < step ? "✓" : i + 1}
                </button>
                <span
                  className={`ml-2 hidden text-[11px] uppercase tracking-widest sm:block ${i <= step ? "text-gold-soft" : "text-muted-foreground"}`}
                >
                  {s}
                </span>
                {i < STEPS.length - 1 && (
                  <div className="mx-3 h-px flex-1 bg-gold/20">
                    <motion.div
                      className="h-px bg-[image:var(--gradient-gold)]"
                      initial={false}
                      animate={{ width: i < step ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
            {/* Form */}
            <div className="rounded-3xl border border-gold/20 bg-surface/40 p-5 backdrop-blur md:p-7">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="c"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xl text-gold-soft">Who is this ratna for?</h2>
                    <input
                      className={inputCls}
                      placeholder="Full name *"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                    />
                    <input
                      className={inputCls}
                      placeholder="WhatsApp number *"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                    <input
                      className={inputCls}
                      placeholder="Email (optional)"
                      inputMode="email"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                    <button
                      disabled={!contactOk}
                      onClick={() => setStep(1)}
                      className="w-full rounded-full bg-[image:var(--gradient-gold)] py-4 text-xs font-medium uppercase tracking-widest text-ink transition disabled:opacity-40"
                    >
                      Continue to Delivery
                    </button>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="d"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xl text-gold-soft">Delivery address</h2>
                    <textarea
                      className={`${inputCls} min-h-24`}
                      placeholder="House / street / landmark *"
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        className={inputCls}
                        placeholder="City *"
                        value={form.city}
                        onChange={(e) => set("city", e.target.value)}
                      />
                      <input
                        className={inputCls}
                        placeholder="State"
                        value={form.state}
                        onChange={(e) => set("state", e.target.value)}
                      />
                    </div>
                    <input
                      className={inputCls}
                      placeholder="PIN code *"
                      inputMode="numeric"
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) => set("pincode", e.target.value.replace(/\D/g, ""))}
                    />
                    <input
                      className={inputCls}
                      placeholder="Birth details or special instructions (optional)"
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep(0)}
                        className="rounded-full border border-gold/30 px-6 py-4 text-xs uppercase tracking-widest text-gold-soft hover:bg-gold/10"
                      >
                        Back
                      </button>
                      <button
                        disabled={!deliveryOk}
                        onClick={() => setStep(2)}
                        className="flex-1 rounded-full bg-[image:var(--gradient-gold)] py-4 text-xs font-medium uppercase tracking-widest text-ink transition disabled:opacity-40"
                      >
                        Review Order
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="r"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <h2 className="font-display text-xl text-gold-soft">Payment method</h2>
                    <div className="space-y-3">
                      {PAYMENTS.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => set("payment", p.id)}
                          className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                            form.payment === p.id
                              ? "border-gold/60 bg-gold/10"
                              : "border-gold/20 hover:border-gold/40"
                          }`}
                        >
                          <span
                            className={`mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${form.payment === p.id ? "border-gold" : "border-gold/40"}`}
                          >
                            {form.payment === p.id && <span className="h-2 w-2 rounded-full bg-gold" />}
                          </span>
                          <span>
                            <span className="block text-sm text-gold-soft">{p.label}</span>
                            <span className="block text-xs text-muted-foreground">{p.hint}</span>
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-gold/15 bg-background/40 p-4 text-sm">
                      <p className="text-gold-soft">{form.name}</p>
                      <p className="text-muted-foreground">{form.phone}</p>
                      <p className="mt-1 text-muted-foreground">
                        {form.address}, {form.city}
                        {form.state ? `, ${form.state}` : ""} — {form.pincode}
                      </p>
                      <button
                        onClick={() => setStep(1)}
                        className="mt-2 text-[11px] uppercase tracking-widest text-gold underline-offset-4 hover:underline"
                      >
                        Edit
                      </button>
                    </div>

                    <button
                      onClick={placeOrder}
                      className="w-full rounded-full bg-[image:var(--gradient-gold)] py-4 text-xs font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)] transition hover:scale-[1.01]"
                    >
                      Place Order · {formatPrice(subtotal)}
                    </button>
                    <p className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
                      <Lock className="h-3 w-3" /> No online payment now — we confirm on WhatsApp first
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <aside className="h-fit rounded-3xl border border-gold/25 bg-surface/50 p-6 backdrop-blur lg:sticky lg:top-28">
              <h2 className="font-display text-xl text-gold-soft">
                Order summary {mounted && count > 0 && <span className="text-sm text-gold/60">({count})</span>}
              </h2>
              <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
                {mounted &&
                  items.map((i) => (
                    <div key={i.id} className="flex gap-3">
                      <img
                        src={i.image}
                        alt={i.title}
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-xs text-gold-soft">{i.title}</p>
                        <p className="text-[11px] text-muted-foreground">Qty {i.qty}</p>
                      </div>
                      <span className="text-xs text-gold-soft">
                        {formatPrice((i.price ?? 0) * i.qty)}
                      </span>
                    </div>
                  ))}
              </div>
              <div className="mt-5 space-y-2 border-t border-gold/15 pt-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-gold-soft">{mounted ? formatPrice(subtotal) : "—"}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Insured shipping</span>
                  <span className="text-gold-soft">Free</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Lab certificate</span>
                  <span className="text-gold-soft">Included</span>
                </div>
              </div>
              <div className="flex items-baseline justify-between border-t border-gold/15 py-4">
                <span className="text-xs uppercase tracking-widest text-gold/70">Total</span>
                <span className="font-display text-3xl text-gold-gradient">
                  {mounted ? formatPrice(subtotal) : "—"}
                </span>
              </div>
              <ul className="space-y-2 text-[11px] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <BadgeCheck className="h-3.5 w-3.5 text-gold" /> 100% natural & lab certified
                </li>
                <li className="flex items-center gap-2">
                  <Truck className="h-3.5 w-3.5 text-gold" /> Free insured delivery across India
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 7-day easy return policy
                </li>
              </ul>
              <button
                onClick={() => navigate({ to: "/cart" })}
                className="mt-5 w-full text-[11px] uppercase tracking-widest text-muted-foreground hover:text-gold"
              >
                ← Back to cart
              </button>
            </aside>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
