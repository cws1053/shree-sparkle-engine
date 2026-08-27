import { useCallback, useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { motion, AnimatePresence } from "motion/react";
import { TIERS, type Report, type Tier } from "@/utils/astrologyEngine";
import { searchCities } from "@/utils/cities";
import { StoreEntrySchema } from "@/lib/kundli.shared";
import {
  storeCreateOrder,
  storeDashboard,
  storeLogin,
  storeReprint,
} from "@/lib/kundli.functions";
import { downloadReportPdf, printReportPdf } from "@/lib/report-pdf";
import { ReportPreview } from "@/components/report-preview";

export const Route = createFileRoute("/store-admin")({
  component: StoreAdminPage,
  head: () => ({
    meta: [
      { title: "Store Counter · Shree Dev Ratna" },
      { name: "description", content: "In-store billing counter for instant Vedic report printing." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Store Counter · Shree Dev Ratna" },
      { property: "og:description", content: "Internal counter for instant report billing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

type Session = { pin: string; storeId: string; operator: string };
type PaymentMode = "cash" | "qr" | "card";
type Dash = Awaited<ReturnType<typeof storeDashboard>>;

const emptyEntry = {
  name: "",
  gender: "",
  dob: "",
  tob: "",
  place: "",
  phone: "",
  email: "",
};

function StoreAdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  return (
    <div className="min-h-dvh bg-[#0b1226] text-[#e9edf6]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(198,160,74,.18),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(15,92,68,.25),transparent_55%)]" />
      <div className="relative">
        <AnimatePresence mode="wait">
          {session ? (
            <Counter key="counter" session={session} onLogout={() => setSession(null)} />
          ) : (
            <LoginScreen key="login" onLogin={setSession} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------------- Login ----------------------------- */

function LoginScreen({ onLogin }: { onLogin: (s: Session) => void }) {
  const [storeId, setStoreId] = useState("SDR-SURAT-01");
  const [operator, setOperator] = useState("");
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const login = useServerFn(storeLogin);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid min-h-dvh place-items-center px-4"
    >
      <motion.form
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onSubmit={async (e) => {
          e.preventDefault();
          setError(null);
          setBusy(true);
          try {
            await login({ data: { pin, storeId, operator } });
            onLogin({ pin, storeId, operator });
          } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed.");
          } finally {
            setBusy(false);
          }
        }}
        className="w-full max-w-sm rounded-3xl border border-[#c6a04a]/40 bg-[#0f1830]/90 p-8 shadow-[0_40px_120px_-40px_rgba(198,160,74,.5)] backdrop-blur"
      >
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#c6a04a]/50 bg-[#c6a04a]/10 font-display text-2xl text-[#e6cf95]">
          ॐ
        </div>
        <h1 className="mt-5 text-center font-display text-xl tracking-widest text-[#e6cf95]">
          STORE COUNTER
        </h1>
        <p className="mt-1 text-center text-[11px] uppercase tracking-[0.3em] text-[#7f8aa6]">
          Shree Dev Ratna · Authorised staff only
        </p>

        <div className="mt-7 space-y-4">
          <AdminField label="Store ID">
            <input className="a-input" value={storeId} onChange={(e) => setStoreId(e.target.value)} required />
          </AdminField>
          <AdminField label="Operator name">
            <input
              className="a-input"
              value={operator}
              onChange={(e) => setOperator(e.target.value)}
              placeholder="e.g. Rakesh"
              required
            />
          </AdminField>
          <AdminField label="Counter PIN">
            <input
              className="a-input tracking-[0.5em]"
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              required
            />
          </AdminField>
        </div>

        {error && <p className="mt-4 text-center text-xs text-red-300">{error}</p>}

        <button
          disabled={busy}
          className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#e6cf95,#c6a04a,#8c6c25)] py-3 font-display text-xs uppercase tracking-[0.3em] text-[#0b1226] disabled:opacity-60"
        >
          {busy ? "Verifying…" : "Unlock Counter"}
        </button>
        <AdminStyles />
      </motion.form>
    </motion.div>
  );
}

/* ---------------------------- Counter ---------------------------- */

function Counter({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [tab, setTab] = useState<"bill" | "dash">("bill");
  const [tier, setTier] = useState<Tier>("basic");
  const [mode, setMode] = useState<PaymentMode>("cash");
  const [form, setForm] = useState({ ...emptyEntry });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ report: Report; orderNo: string } | null>(null);
  const [dash, setDash] = useState<Dash | null>(null);
  const [reprintNo, setReprintNo] = useState("");
  const [placeOpen, setPlaceOpen] = useState(false);

  const create = useServerFn(storeCreateOrder);
  const loadDash = useServerFn(storeDashboard);
  const reprint = useServerFn(storeReprint);
  const cities = useMemo(() => searchCities(form.place), [form.place]);
  const set = (k: keyof typeof emptyEntry, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const refresh = useCallback(async () => {
    try {
      setDash(await loadDash({ data: { pin: session.pin, storeId: session.storeId } }));
    } catch {
      /* dashboard refresh is non-critical */
    }
  }, [loadDash, session.pin, session.storeId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = StoreEntrySchema.safeParse({
      ...form,
      tier,
      pin: session.pin,
      storeId: session.storeId,
      operator: session.operator,
      paymentMode: mode,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the entry fields.");
      return;
    }
    setBusy(true);
    try {
      const out = await create({ data: parsed.data });
      const payload = { report: out.report as Report, orderNo: out.orderNo };
      setResult(payload);
      printReportPdf(payload.report, payload.orderNo);
      void refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate the report.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <header className="sticky top-0 z-20 border-b border-[#c6a04a]/25 bg-[#0b1226]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="font-display text-sm tracking-[0.3em] text-[#e6cf95]">SDR COUNTER</p>
            <p className="text-[11px] text-[#7f8aa6]">
              {session.storeId} · {session.operator}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {(["bill", "dash"] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  if (t === "dash") void refresh();
                }}
                className={`rounded-full px-4 py-2 text-[11px] uppercase tracking-widest transition ${
                  tab === t
                    ? "bg-[linear-gradient(135deg,#e6cf95,#c6a04a)] text-[#0b1226]"
                    : "border border-[#c6a04a]/35 text-[#c6a04a]"
                }`}
              >
                {t === "bill" ? "New Bill" : "Dashboard"}
              </button>
            ))}
            <button
              onClick={onLogout}
              className="rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-widest text-[#7f8aa6] hover:text-white"
            >
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {tab === "bill" && (
          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            <form
              onSubmit={generate}
              className="rounded-3xl border border-[#c6a04a]/25 bg-[#0f1830]/80 p-6"
            >
              <h2 className="font-display text-lg text-[#e6cf95]">Counter Entry</h2>
              <p className="mt-1 text-[11px] text-[#7f8aa6]">
                Fast entry — Tab through fields, then Instant Generate &amp; Print.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <AdminField label="Customer name *">
                  <input className="a-input" required value={form.name} onChange={(e) => set("name", e.target.value)} />
                </AdminField>
                <AdminField label="Gender">
                  <select className="a-input" value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                    <option value="">—</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </AdminField>
                <AdminField label="Date of birth *">
                  <input className="a-input" required type="date" value={form.dob} onChange={(e) => set("dob", e.target.value)} />
                </AdminField>
                <AdminField label="Time of birth *">
                  <input className="a-input" required type="time" value={form.tob} onChange={(e) => set("tob", e.target.value)} />
                </AdminField>
                <div className="relative sm:col-span-2">
                  <AdminField label="Birth place *">
                    <input
                      className="a-input"
                      required
                      autoComplete="off"
                      value={form.place}
                      onChange={(e) => {
                        set("place", e.target.value);
                        setPlaceOpen(true);
                      }}
                      onBlur={() => setTimeout(() => setPlaceOpen(false), 150)}
                      placeholder="Surat…"
                    />
                  </AdminField>
                  {placeOpen && cities.length > 0 && (
                    <ul className="absolute z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-xl border border-[#c6a04a]/30 bg-[#0f1830] p-1">
                      {cities.map((c) => (
                        <li key={c.name}>
                          <button
                            type="button"
                            onMouseDown={() => {
                              set("place", c.name);
                              setPlaceOpen(false);
                            }}
                            className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[#c6a04a]/15"
                          >
                            {c.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <AdminField label="Phone *">
                  <input className="a-input" required type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </AdminField>
                <AdminField label="Email (optional)">
                  <input className="a-input" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
                </AdminField>
              </div>

              <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-[#7f8aa6]">Report tier</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {(Object.keys(TIERS) as Tier[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`rounded-2xl border px-3 py-3 text-left transition ${
                      tier === t
                        ? "border-[#c6a04a] bg-[#c6a04a]/15"
                        : "border-white/10 hover:border-[#c6a04a]/50"
                    }`}
                  >
                    <p className="font-display text-lg text-[#e6cf95]">₹{TIERS[t].price}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#7f8aa6]">{t}</p>
                  </button>
                ))}
              </div>

              <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-[#7f8aa6]">Payment mode</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    ["cash", "💵 Cash"],
                    ["qr", "📱 Store QR"],
                    ["card", "💳 POS Card"],
                  ] as [PaymentMode, string][]
                ).map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-xl border py-3 text-xs transition ${
                      mode === m
                        ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-200"
                        : "border-white/10 text-[#9aa5bf] hover:border-emerald-400/40"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {error && <p className="mt-4 text-xs text-red-300">{error}</p>}

              <button
                disabled={busy}
                className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#e6cf95,#c6a04a,#8c6c25)] py-4 font-display text-xs uppercase tracking-[0.3em] text-[#0b1226] disabled:opacity-60"
              >
                {busy ? "Generating…" : `⚡ Instant Generate & Print · ₹${TIERS[tier].price}`}
              </button>
              <p className="mt-2 text-center text-[10px] text-[#7f8aa6]">
                Bypasses the online gateway and logs the transaction to the store ledger.
              </p>
            </form>

            <div className="space-y-4">
              {result ? (
                <div className="rounded-3xl border border-[#c6a04a]/25 bg-[#0f1830]/80 p-2">
                  <ReportPreview report={result.report} orderNo={result.orderNo} compact />
                  <div className="flex gap-2 p-4 pt-2">
                    <button
                      onClick={() => printReportPdf(result.report, result.orderNo)}
                      className="flex-1 rounded-full bg-[linear-gradient(135deg,#e6cf95,#c6a04a)] py-3 text-[11px] uppercase tracking-widest text-[#0b1226]"
                    >
                      🖨 Print again
                    </button>
                    <button
                      onClick={() => {
                        setResult(null);
                        setForm({ ...emptyEntry });
                      }}
                      className="flex-1 rounded-full border border-white/15 py-3 text-[11px] uppercase tracking-widest text-[#9aa5bf]"
                    >
                      Next customer
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-[#c6a04a]/25 p-10 text-center text-sm text-[#7f8aa6]">
                  The generated report preview and print controls appear here.
                </div>
              )}

              <DashCards dash={dash} />
            </div>
          </div>
        )}

        {tab === "dash" && (
          <div className="space-y-6">
            <DashCards dash={dash} />

            <div className="rounded-3xl border border-[#c6a04a]/25 bg-[#0f1830]/80 p-6">
              <h3 className="font-display text-sm uppercase tracking-[0.25em] text-[#e6cf95]">
                Re-print a past order
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <input
                  className="a-input max-w-xs flex-1"
                  placeholder="Order number e.g. CTR-20260827-AB12X"
                  value={reprintNo}
                  onChange={(e) => setReprintNo(e.target.value)}
                />
                <button
                  onClick={async () => {
                    setError(null);
                    try {
                      const out = await reprint({
                        data: { pin: session.pin, orderNo: reprintNo.trim() },
                      });
                      const r = out.report as unknown as Report;
                      downloadReportPdf(r, out.orderNo);
                      printReportPdf(r, out.orderNo);
                    } catch (err) {
                      setError(err instanceof Error ? err.message : "Re-print failed.");
                    }
                  }}
                  className="rounded-full bg-[linear-gradient(135deg,#e6cf95,#c6a04a)] px-6 py-3 text-[11px] uppercase tracking-widest text-[#0b1226]"
                >
                  Fetch & Print
                </button>
              </div>
              {error && <p className="mt-3 text-xs text-red-300">{error}</p>}
            </div>

            <div className="overflow-x-auto rounded-3xl border border-[#c6a04a]/25 bg-[#0f1830]/80">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead className="text-[10px] uppercase tracking-widest text-[#7f8aa6]">
                  <tr>
                    {["Order", "Customer", "Tier", "Amount", "Mode", "Channel", "Time", ""].map((h) => (
                      <th key={h} className="px-4 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(dash?.recent ?? []).map((r) => (
                    <tr key={r.id} className="border-t border-white/5">
                      <td className="px-4 py-2.5 font-mono text-[#e6cf95]">{r.order_no}</td>
                      <td className="px-4 py-2.5">{r.full_name}</td>
                      <td className="px-4 py-2.5 capitalize">{r.tier}</td>
                      <td className="px-4 py-2.5">₹{r.amount}</td>
                      <td className="px-4 py-2.5 uppercase">{r.payment_mode}</td>
                      <td className="px-4 py-2.5 capitalize">{r.channel}</td>
                      <td className="px-4 py-2.5 text-[#7f8aa6]">
                        {new Date(r.created_at).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-4 py-2.5">
                        <button
                          onClick={() => setReprintNo(r.order_no)}
                          className="text-[10px] uppercase tracking-widest text-[#c6a04a] hover:underline"
                        >
                          Re-print
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!dash?.recent?.length && (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-[#7f8aa6]">
                        No orders yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
      <AdminStyles />
    </motion.div>
  );
}

function DashCards({ dash }: { dash: Dash | null }) {
  const items: [string, string][] = [
    ["Today's cash", `₹${dash?.todayCash ?? 0}`],
    ["Today's total", `₹${dash?.todayTotal ?? 0}`],
    ["Reports printed", `${dash?.todayCount ?? 0}`],
    ["Counter / Online", `${dash?.storeCount ?? 0} / ${dash?.onlineCount ?? 0}`],
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map(([k, v]) => (
        <div
          key={k}
          className="rounded-2xl border border-[#c6a04a]/25 bg-[#0f1830]/80 px-4 py-4"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7f8aa6]">{k}</p>
          <p className="mt-1 font-display text-xl text-[#e6cf95]">{v}</p>
        </div>
      ))}
    </div>
  );
}

function AdminField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] uppercase tracking-[0.22em] text-[#7f8aa6]">{label}</span>
      {children}
    </label>
  );
}

function AdminStyles() {
  return (
    <style>{`.a-input{width:100%;border-radius:.8rem;border:1px solid rgba(198,160,74,.3);background:rgba(8,14,30,.85);padding:.65rem .85rem;font-size:.9rem;color:#e9edf6;outline:none}.a-input:focus{border-color:#c6a04a;box-shadow:0 0 0 3px rgba(198,160,74,.18)}.a-input::placeholder{color:#63708d}`}</style>
  );
}
