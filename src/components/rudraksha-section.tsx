import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";

const RUDRAKSHA = [
  { mukhi: "1", planet: "Sun · Surya", benefit: "Consciousness, authority, mokṣa", color: "oklch(0.7 0.22 40)" },
  { mukhi: "2", planet: "Moon · Chandra", benefit: "Harmony in relationships & mind", color: "oklch(0.88 0.06 90)" },
  { mukhi: "3", planet: "Mars · Mangal", benefit: "Confidence, past-karma release", color: "oklch(0.55 0.2 25)" },
  { mukhi: "4", planet: "Mercury · Budh", benefit: "Intellect, speech, learning", color: "oklch(0.6 0.16 155)" },
  { mukhi: "5", planet: "Jupiter · Guru", benefit: "Wisdom, health, protection", color: "oklch(0.75 0.14 85)" },
  { mukhi: "6", planet: "Venus · Shukra", benefit: "Love, arts, family bliss", color: "oklch(0.72 0.14 320)" },
  { mukhi: "7", planet: "Saturn · Shani", benefit: "Wealth flow, obstacle removal", color: "oklch(0.5 0.14 260)" },
  { mukhi: "8", planet: "Ketu / Ganesh", benefit: "Success, obstacle-breaker", color: "oklch(0.45 0.09 40)" },
  { mukhi: "9", planet: "Durga · Bhairav", benefit: "Courage, fearlessness, śakti", color: "oklch(0.42 0.18 20)" },
];

export function RudrakshaSection() {
  return (
    <section id="rudraksha" className="relative border-t border-gold/15 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-gold">Sacred Rudraksha</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            The <span className="text-gold-gradient">Tears of Śiva</span>
          </h2>
          <p className="mt-4 font-devanagari text-lg text-gold-soft">रुद्राक्ष · Rudrākṣa</p>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Each mukhi (face) of Rudraksha channels a specific planetary energy. Worn on a mauli, they protect the aura, calm the nervous system, and amplify sadhana.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {RUDRAKSHA.map((r, i) => (
            <motion.div
              key={r.mukhi}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 5) * 0.06 }}
              whileHover={{ y: -6, rotateY: 8 }}
              style={{ ["--rud" as string]: r.color }}
              className="group relative flex flex-col items-center gap-3 rounded-2xl border border-gold/20 bg-card p-5 text-center backdrop-blur transition hover:border-gold/50"
            >
              <div
                className="relative grid h-24 w-24 place-items-center rounded-full"
                style={{
                  background: `radial-gradient(circle at 30% 25%, oklch(0.98 0.02 60), var(--rud) 60%, oklch(0.2 0.08 30) 100%)`,
                  boxShadow: `0 20px 40px -18px var(--rud), inset 0 -4px 12px oklch(0 0 0 / .35), inset 0 4px 12px oklch(1 0 0 / .1)`,
                }}
              >
                {/* facets */}
                {Array.from({ length: 8 }).map((_, k) => (
                  <span
                    key={k}
                    className="absolute inset-2 rounded-full border border-white/10"
                    style={{ transform: `rotate(${k * 22.5}deg)` }}
                  />
                ))}
                <span className="relative z-10 font-display text-2xl text-white drop-shadow">{r.mukhi}</span>
                <span className="absolute -bottom-2 text-[9px] uppercase tracking-widest text-gold/80">Mukhi</span>
              </div>
              <p className="mt-3 font-display text-sm text-foreground">{r.planet}</p>
              <p className="text-xs text-muted-foreground">{r.benefit}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/category/$slug"
            params={{ slug: "rudraksha" }}
            className="rounded-full bg-[image:var(--gradient-gold)] px-7 py-3 text-sm uppercase tracking-widest text-ink shadow-lg"
          >
            Shop Rudraksha
          </Link>
          <a href="https://wa.me/919664593780" className="rounded-full border border-gold/40 px-7 py-3 text-sm uppercase tracking-widest text-gold-soft hover:bg-gold/10">
            Consult a Mukhi
          </a>
        </div>
      </div>
    </section>
  );
}
