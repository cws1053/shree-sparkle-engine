import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { categories } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Gems — Shree Dev Ratna" },
      {
        name: "description",
        content:
          "Browse all nine sacred Navratna gemstones and Rudraksha. Lab-certified, energised, matched to your Vedic horoscope.",
      },
      { property: "og:title", content: "Shop All Gems — Shree Dev Ratna" },
      {
        property: "og:description",
        content: "Nine sacred Navratna gems + Rudraksha. Lab-certified.",
      },
    ],
  }),
  component: Shop,
});

function Shop() {
  const totalProducts = categories.reduce((s, c) => s + c.products.length, 0);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <section className="relative pt-32 pb-16 md:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,oklch(0.3_0.15_320/.35),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-5 text-center md:px-8">
          <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold/70">
            <span className="h-px w-8 bg-gold/40" />
            The Sacred Collection
            <span className="h-px w-8 bg-gold/40" />
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">
            <span className="text-gold-gradient">Shop All Gems</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            {totalProducts} certified natural gemstones · nine planets · one destiny.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-24 md:grid-cols-2 md:px-8 lg:grid-cols-3">
        {categories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.08 }}
          >
            <Link
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group relative block overflow-hidden rounded-3xl border border-gold/15 bg-surface/40 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-gold/40"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl transition group-hover:opacity-80"
                style={{ background: `radial-gradient(circle, ${c.gemColor}, transparent 70%)` }}
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                    {c.planet}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-gold-soft">{c.name}</h2>
                  <p className="mt-1 font-devanagari text-lg text-foreground/80">
                    {c.hindi}
                  </p>
                </div>
                <div
                  className="h-16 w-16 shrink-0 animate-float rounded-full ring-1 ring-white/20"
                  style={{
                    background: `radial-gradient(circle at 30% 25%, oklch(1 0 0 / .9), ${c.gemColor} 45%, oklch(0.15 0.03 300) 100%)`,
                    boxShadow: `0 0 30px ${c.gemColor}, inset -6px -8px 20px oklch(0 0 0 / .55), inset 4px 4px 12px oklch(1 0 0 / .35)`,
                  }}
                />
              </div>
              <div className="relative mt-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.3em] text-gold-soft">
                  {c.products.length} pieces
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-gold transition group-hover:tracking-[0.45em]">
                  Explore →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>
      <SiteFooter />
    </div>
  );
}
