import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";

import { getRudrakshaByMukhi } from "@/lib/catalog";
import { getPlaceholder } from "@/lib/placeholders";

const DEFAULT_RUDRAKSHA = getPlaceholder("rudraksha");

const MUKHI_META: { mukhi: number; planet: string; benefit: string }[] = [
  { mukhi: 1, planet: "Sun · Surya", benefit: "Consciousness, authority, mokṣa" },
  { mukhi: 3, planet: "Mars · Mangal", benefit: "Confidence, past-karma release" },
  { mukhi: 4, planet: "Mercury · Budh", benefit: "Intellect, speech, learning" },
  { mukhi: 5, planet: "Jupiter · Guru", benefit: "Wisdom, health, protection" },
  { mukhi: 6, planet: "Venus · Shukra", benefit: "Love, arts, family bliss" },
  { mukhi: 7, planet: "Saturn · Shani", benefit: "Wealth flow, obstacle removal" },
  { mukhi: 8, planet: "Ketu / Ganesh", benefit: "Success, obstacle-breaker" },
  { mukhi: 10, planet: "Vishnu · All Grahas", benefit: "Shield from all directions" },
  { mukhi: 12, planet: "Surya · Aditya", benefit: "Radiance, leadership, vitality" },
];

const RUDRAKSHA = MUKHI_META.map((m) => {
  const product = getRudrakshaByMukhi(m.mukhi);
  return {
    ...m,
    mukhi: String(m.mukhi),
    image: product?.image ?? DEFAULT_RUDRAKSHA,
    productId: product?.id,
  };
});

export function RudrakshaSection() {
  return (
    <section id="rudraksha" className="relative border-t border-gold/15 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-gold">Sacred Rudraksha</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            The <span className="text-gold-gradient">Tears of Śiva</span>
          </h2>
          <p className="mt-4 font-devanagari text-lg text-gold-soft">रुद्राक्ष · Rudrākṣa</p>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Each mukhi (face) of Rudraksha channels a specific planetary energy. Worn on a mauli,
            they protect the aura, calm the nervous system, and amplify sadhana.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {RUDRAKSHA.map((r, i) => {
            const inner = (
              <>
                <div
                  className="relative h-28 w-28 animate-float"
                  style={{ animationDelay: `${(i % 5) * 0.4}s` }}
                >
                  <div className="absolute inset-0 animate-breathe rounded-full bg-[radial-gradient(circle,oklch(0.75_0.15_60/.35),transparent_65%)] blur-xl" />
                  <div className="absolute inset-0 rounded-full ring-1 ring-gold/25 animate-spin-slow" />
                  <img
                    src={r.image}
                    alt={`${r.mukhi} Mukhi Rudraksha`}
                    loading="lazy"
                    className="relative h-full w-full rounded-full object-cover shadow-[0_10px_30px_-10px_oklch(0.35_0.1_40/.7)] transition group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = DEFAULT_RUDRAKSHA;
                    }}
                  />
                  <span className="absolute -bottom-2 left-1/2 grid h-7 min-w-7 -translate-x-1/2 place-items-center rounded-full bg-[image:var(--gradient-gold)] px-2 font-display text-xs font-bold text-ink shadow-lg">
                    {r.mukhi}
                  </span>
                </div>
                <p className="mt-3 font-display text-sm text-foreground">{r.planet}</p>
                <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-gold/80">
                  Explore →
                </span>
              </>
            );
            const cardCls =
              "group relative flex flex-col items-center gap-3 rounded-2xl border border-gold/20 bg-card p-5 text-center backdrop-blur transition hover:border-gold/50 hover:shadow-[0_20px_50px_-20px_oklch(0.55_0.15_55/.6)]";
            return (
              <motion.div
                key={r.mukhi}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 5) * 0.06 }}
                whileHover={{ y: -8, rotate: 4 }}
              >
                {r.productId ? (
                  <Link to="/product/$id" params={{ id: r.productId }} className={cardCls}>
                    {inner}
                  </Link>
                ) : (
                  <Link to="/category/$slug" params={{ slug: "rudraksha" }} className={cardCls}>
                    {inner}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/category/$slug"
            params={{ slug: "rudraksha" }}
            className="rounded-full bg-[image:var(--gradient-gold)] px-7 py-3 text-sm uppercase tracking-widest text-ink shadow-lg"
          >
            Shop Rudraksha
          </Link>
          <a
            href="https://wa.me/919664593780"
            className="rounded-full border border-gold/40 px-7 py-3 text-sm uppercase tracking-widest text-gold-soft hover:bg-gold/10"
          >
            Consult a Mukhi
          </a>
        </div>
      </div>
    </section>
  );
}
