import { motion } from "motion/react";
import type { Report } from "@/utils/astrologyEngine";
import { downloadReportPdf, printReportPdf } from "@/lib/report-pdf";

export function ReportPreview({
  report,
  orderNo,
  onRestart,
  compact = false,
}: {
  report: Report;
  orderNo: string;
  onRestart?: () => void;
  compact?: boolean;
}) {
  const g = report.gemstone.primary;
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-gold/30 bg-surface p-6 md:p-9"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
            Order {orderNo} · {report.tierLabel}
          </p>
          <h2 className="text-gold-gradient mt-2 font-display text-2xl md:text-3xl">
            {report.input.name}&rsquo;s Dossier is Ready
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {report.input.resolvedPlace} · {report.input.tob} ·{" "}
            {report.input.dob.split("-").reverse().join("/")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => downloadReportPdf(report, orderNo)}
            className="rounded-full bg-[image:var(--gradient-gold)] px-5 py-2.5 text-xs uppercase tracking-widest text-ink"
          >
            ⬇ Download PDF
          </button>
          <button
            onClick={() => printReportPdf(report, orderNo)}
            className="rounded-full border border-gold/50 px-5 py-2.5 text-xs uppercase tracking-widest text-gold hover:bg-gold/10"
          >
            🖨 Print
          </button>
          {onRestart && (
            <button
              onClick={onRestart}
              className="rounded-full border border-border px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground hover:text-gold"
            >
              New report
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 rounded-2xl border border-gold/20 bg-background p-5 text-sm leading-relaxed text-foreground">
        {report.summary}
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Stat label="Lagna" value={report.kundli.lagna} />
        <Stat label="Rashi" value={report.kundli.rashi} />
        <Stat
          label="Nakshatra"
          value={`${report.kundli.nakshatra} · Pada ${report.kundli.nakshatraPada}`}
        />
        <Stat label="Mulank" value={`${report.numerology.mulank}`} />
        <Stat label="Bhagyank" value={`${report.numerology.bhagyank}`} />
        <Stat label="Name Number" value={`${report.numerology.nameNumber}`} />
      </div>

      {!compact && (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-[auto_1fr]">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Lo Shu Grid
              </p>
              <div className="grid w-[168px] grid-cols-3 overflow-hidden rounded-xl border border-gold/40">
                {report.numerology.loShu.cells.map((c) => (
                  <div
                    key={c.number}
                    className={`grid h-14 place-items-center border border-gold/15 font-display text-lg ${
                      c.count ? "bg-emerald-900/15 text-gold" : "bg-background text-muted-foreground/40"
                    }`}
                  >
                    {c.count ? String(c.number).repeat(Math.min(c.count, 3)) : "–"}
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                Missing: {report.numerology.loShu.missing.join(", ") || "none"}
              </p>
            </div>

            <div className="rounded-2xl border border-gold/30 bg-[image:var(--gradient-gold)] p-5 text-ink">
              <p className="text-[10px] uppercase tracking-[0.3em] opacity-70">
                Primary Lucky Navratna
              </p>
              <p className="mt-1 font-display text-2xl">
                {g.gem} <span className="font-devanagari text-lg">{g.hindi}</span>
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                {[
                  ["Weight", `${g.ratti} Ratti / ${g.carat} ct`],
                  ["Metal", g.metal],
                  ["Finger", g.finger],
                  ["Day", g.day],
                  ["Time", g.time],
                  ["Planet", g.planet],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[9px] uppercase tracking-widest opacity-60">{k}</p>
                    <p className="font-semibold">{v}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-devanagari text-sm">{g.mantra}</p>
              <a
                href={g.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-ink px-5 py-2 text-[11px] uppercase tracking-widest text-gold"
              >
                Buy certified {g.gem} →
              </a>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-gold/20">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="bg-background text-[10px] uppercase tracking-widest text-muted-foreground">
                <tr>
                  {["Planet", "Sign", "Degree", "House", "Nakshatra", "Motion"].map((h) => (
                    <th key={h} className="px-3 py-2.5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {report.kundli.planets.map((p) => (
                  <tr key={p.key} className="border-t border-gold/10">
                    <td className="px-3 py-2 font-semibold text-gold">
                      {p.name} <span className="font-devanagari">{p.hindi}</span>
                    </td>
                    <td className="px-3 py-2">{p.sign}</td>
                    <td className="px-3 py-2">{p.degreeInSign.toFixed(2)}°</td>
                    <td className="px-3 py-2">{p.house}</td>
                    <td className="px-3 py-2">{p.nakshatra}</td>
                    <td className="px-3 py-2">{p.retrograde ? "Retrograde" : "Direct"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            The full {report.tierLabel} PDF contains the Kundli chart, all 8 Lo Shu planes,
            Vimshottari dasha timeline, remedies and purchase links.
          </p>
        </>
      )}
    </motion.section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gold/20 bg-background px-4 py-3">
      <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-sm text-foreground">{value}</p>
    </div>
  );
}
