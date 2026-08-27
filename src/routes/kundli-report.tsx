import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { motion, AnimatePresence } from "motion/react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { TIERS, type Report, type Tier } from "@/utils/astrologyEngine";
import { searchCities } from "@/utils/cities";
import { BirthSchema } from "@/lib/kundli.shared";
import { createPaymentOrder, verifyPaymentAndGenerate } from "@/lib/kundli.functions";
import { downloadReportPdf } from "@/lib/report-pdf";
import { siteInfo } from "@/lib/site-info";
import { ReportPreview } from "@/components/report-preview";

export const Route = createFileRoute("/kundli-report")({
  component: KundliReportPage,
  head: () => ({
    meta: [
      { title: "AI Kundli, Numerology & Gemstone Report | Shree Dev Ratna" },
      {
        name: "description",
        content:
          "Get an instant Vedic Kundli, Lo Shu numerology and personalised Navratna gemstone prescription PDF — from ₹199. Beej mantras, Rudraksha, Lal Kitab & dosha remedies.",
      },
      { property: "og:title", content: "AI Kundli, Numerology & Gemstone Report" },
      {
        property: "og:description",
        content:
          "Instant Vedic astrology, Lo Shu grid and lucky gemstone dossier delivered as a printable PDF.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};
type RazorpayCtor = new (options: Record<string, unknown>) => { open: () => void };

function loadRazorpay(): Promise<RazorpayCtor | null> {
  return new Promise((resolve) => {
    const w = window as unknown as { Razorpay?: RazorpayCtor };
    if (w.Razorpay) return resolve(w.Razorpay);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(w.Razorpay ?? null);
    s.onerror = () => resolve(null);
    document.body.appendChild(s);
  });
}

const empty = {
  name: "",
  gender: "",
  dob: "",
  tob: "",
  place: "",
  phone: "",
  email: "",
};

function KundliReportPage() {
  const [tier, setTier] = useState<Tier>("advance");
  const [form, setForm] = useState({ ...empty });
  const [placeQuery, setPlaceQuery] = useState("");
  const [showPlaces, setShowPlaces] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<{ report: Report; orderNo: string } | null>(null);

  const startPayment = useServerFn(createPaymentOrder);
  const verify = useServerFn(verifyPaymentAndGenerate);
  const suggestions = useMemo(() => searchCities(placeQuery), [placeQuery]);

  const set = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = BirthSchema.safeParse({ ...form, tier });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setBusy(true);
    try {
      const order = await startPayment({ data: parsed.data });
      const Razorpay = await loadRazorpay();
      if (!Razorpay) throw new Error("Could not load the payment window. Check your connection.");

      const rz = new Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: "INR",
        name: "Shree Dev Ratna",
        description: TIERS[tier].label,
        order_id: order.orderId,
        prefill: { name: form.name, contact: form.phone, email: form.email || undefined },
        theme: { color: "#0c162e" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (res: RazorpayResponse) => {
          try {
            const out = await verify({ data: { ...res, orderNo: order.orderNo } });
            setReport(out as { report: Report; orderNo: string });
            downloadReportPdf(out.report as Report, out.orderNo);
            window.open(
              `https://wa.me/${siteInfo.phoneRaw}?text=${encodeURIComponent(
                `Namaste 🙏 I just purchased the ${TIERS[tier].label} (Order ${out.orderNo}) for ${form.name}. Please share my energised gemstone quote and muhurta.`,
              )}`,
              "_blank",
            );
          } catch (err) {
            setError(err instanceof Error ? err.message : "Verification failed.");
          } finally {
            setBusy(false);
          }
        },
      });
      rz.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div className="min-h-dvh bg-background">
      <SiteNav />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 md:px-8">
        {report ? (
          <ReportPreview
            report={report.report}
            orderNo={report.orderNo}
            onRestart={() => {
              setReport(null);
              setForm({ ...empty });
              setPlaceQuery("");
            }}
          />
        ) : (
          <>
            <motion.header
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">
                AI Jyotish · Numerology · Ratna Vidhan
              </p>
              <h1 className="text-gold-gradient mt-3 font-display text-3xl md:text-5xl">
                Your Personal Kundli & Gemstone Dossier
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">
                Computed from your exact birth coordinates with the Lahiri ayanamsa — Lagna,
                Nakshatra, Vimshottari dasha, Lo Shu grid and your prescribed Navratna, delivered as
                a royal printable PDF within seconds of payment.
              </p>
            </motion.header>

            {/* Tiers */}
            <section className="mt-12 grid gap-5 md:grid-cols-3">
              {(Object.keys(TIERS) as Tier[]).map((t, i) => {
                const meta = TIERS[t];
                const active = tier === t;
                return (
                  <motion.button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -6 }}
                    className={`relative overflow-hidden rounded-3xl border p-6 text-left transition ${
                      active
                        ? "border-gold bg-[image:var(--gradient-gold)] text-ink shadow-[var(--shadow-gold)]"
                        : "border-gold/25 bg-surface text-foreground hover:border-gold/60"
                    }`}
                  >
                    {t === "advance" && (
                      <span className="absolute right-4 top-4 rounded-full bg-emerald-700 px-3 py-1 text-[10px] uppercase tracking-widest text-white">
                        Most chosen
                      </span>
                    )}
                    <p className="text-[10px] uppercase tracking-[0.3em] opacity-70">{meta.pages}</p>
                    <h2 className="mt-2 font-display text-lg leading-snug">{meta.label}</h2>
                    <p className="mt-3 font-display text-3xl">₹{meta.price}</p>
                    <p className="mt-3 text-xs leading-relaxed opacity-85">{meta.blurb}</p>
                    <span
                      className={`mt-5 inline-block rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest ${
                        active ? "bg-ink/15" : "border border-gold/40 text-gold"
                      }`}
                    >
                      {active ? "Selected ✓" : "Select"}
                    </span>
                  </motion.button>
                );
              })}
            </section>

            {/* Form */}
            <motion.form
              onSubmit={onSubmit}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-14 max-w-3xl rounded-3xl border border-gold/25 bg-surface p-6 shadow-[var(--shadow-deep)] md:p-9"
            >
              <h2 className="font-display text-xl text-foreground">Birth Details</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Accuracy of birth time directly improves the Lagna and dasha precision.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Field label="Full name *">
                  <input
                    className="k-input"
                    required
                    maxLength={80}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="As per official records"
                  />
                </Field>
                <Field label="Gender">
                  <select
                    className="k-input"
                    value={form.gender}
                    onChange={(e) => set("gender", e.target.value)}
                  >
                    <option value="">—</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Date of birth (DD/MM/YYYY) *">
                  <input
                    className="k-input"
                    required
                    type="date"
                    value={form.dob}
                    onChange={(e) => set("dob", e.target.value)}
                  />
                </Field>
                <Field label="Time of birth *">
                  <input
                    className="k-input"
                    required
                    type="time"
                    value={form.tob}
                    onChange={(e) => set("tob", e.target.value)}
                  />
                </Field>
                <div className="relative md:col-span-2">
                  <Field label="Birth place (city) *">
                    <input
                      className="k-input"
                      required
                      value={placeQuery}
                      onChange={(e) => {
                        setPlaceQuery(e.target.value);
                        set("place", e.target.value);
                        setShowPlaces(true);
                      }}
                      onFocus={() => setShowPlaces(true)}
                      onBlur={() => setTimeout(() => setShowPlaces(false), 150)}
                      placeholder="Start typing… e.g. Surat"
                      autoComplete="off"
                    />
                  </Field>
                  <AnimatePresence>
                    {showPlaces && suggestions.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-gold/30 bg-card p-1 shadow-xl"
                      >
                        {suggestions.map((c) => (
                          <li key={c.name}>
                            <button
                              type="button"
                              onMouseDown={() => {
                                setPlaceQuery(c.name);
                                set("place", c.name);
                                setShowPlaces(false);
                              }}
                              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-gold/10"
                            >
                              <span>{c.name}</span>
                              <span className="text-[10px] text-muted-foreground">
                                GMT{c.tz >= 0 ? "+" : ""}
                                {c.tz}
                              </span>
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
                <Field label="WhatsApp number *">
                  <input
                    className="k-input"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </Field>
                <Field label="Email (optional)">
                  <input
                    className="k-input"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </Field>
              </div>

              <div className="mt-7 flex flex-col items-center gap-3 rounded-2xl border border-gold/20 bg-background p-5 sm:flex-row sm:justify-between">
                <div>
                  <p className="font-display text-sm text-foreground">{TIERS[tier].label}</p>
                  <p className="text-xs text-muted-foreground">
                    {TIERS[tier].pages} · Instant PDF + WhatsApp follow-up
                  </p>
                </div>
                <p className="font-display text-3xl text-gold">₹{TIERS[tier].price}</p>
              </div>

              {error && (
                <p className="mt-4 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="mt-6 w-full rounded-full bg-[image:var(--gradient-gold)] py-4 font-display text-sm uppercase tracking-[0.25em] text-ink transition hover:brightness-105 disabled:opacity-60"
              >
                {busy ? "Opening secure payment…" : `Pay ₹${TIERS[tier].price} & Generate Report`}
              </button>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                🔒 Secure Razorpay checkout · UPI, cards, netbanking · PDF downloads automatically
              </p>
            </motion.form>

            <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-muted-foreground">
              Visiting our Surat showroom? Reports can also be generated and printed instantly at
              our in-store counter.
            </p>
          </>
        )}
      </main>

      <SiteFooter />
      <style>{`.k-input{width:100%;border-radius:.85rem;border:1px solid color-mix(in oklab, var(--gold) 28%, transparent);background:var(--background);padding:.7rem .9rem;font-size:.9rem;color:var(--foreground);outline:none}.k-input:focus{border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in oklab, var(--gold) 18%, transparent)}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
