import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { ProductCard } from "@/components/product-card";
import { type Category, type Product } from "@/lib/catalog";
import { getCategoryInfo } from "@/lib/category-info";
import { getPlaceholder } from "@/lib/placeholders";

export type SortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "carat-asc"
  | "carat-desc"
  | "discount";

export function buildCategoryHead(c: Category) {
  const title = `${c.name} — ${c.products.length} certified stones`;
  const desc = `Shop certified natural ${c.name} — ${c.hindi} · Gemstone of ${c.planet}. Lab-tested, energised, matched to your horoscope.`;
  return {
    meta: [
      { title },
      { name: "description", content: desc },
      { property: "og:title", content: title },
      { property: "og:description", content: desc },
      ...(c.products[0]?.image ? [{ property: "og:image", content: c.products[0].image }] : []),
    ],
  };
}

export function CategoryView({ category }: { category: Category }) {
  const bounds = useMemo(() => {
    const prices = category.products.map((p: Product) => p.price ?? 0).filter((n: number) => n > 0);
    const carats = category.products
      .map((p: Product) => p.carats ?? 0)
      .filter((n: number) => n > 0);
    return {
      priceMin: Math.floor(Math.min(...prices, 0)),
      priceMax: Math.ceil(Math.max(...prices, 100000)),
      caratMin: Math.floor(Math.min(...carats, 0)),
      caratMax: Math.ceil(Math.max(...carats, 10)),
    };
  }, [category]);

  const [maxPrice, setMaxPrice] = useState(bounds.priceMax);
  const [maxCarat, setMaxCarat] = useState(bounds.caratMax);
  const [onlySale, setOnlySale] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState<"grid" | "single">("grid");

  const filtered = useMemo(() => {
    let list = category.products.filter((p: Product) => {
      if (p.price != null && p.price > maxPrice) return false;
      if (p.carats != null && p.carats > maxCarat) return false;
      if (onlySale && !p.discount) return false;
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case "price-desc":
        list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case "carat-asc":
        list = [...list].sort((a, b) => (a.carats ?? 0) - (b.carats ?? 0));
        break;
      case "carat-desc":
        list = [...list].sort((a, b) => (b.carats ?? 0) - (a.carats ?? 0));
        break;
      case "discount":
        list = [...list].sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0));
        break;
    }
    return list;
  }, [category, maxPrice, maxCarat, onlySale, sort]);

  const reset = () => {
    setMaxPrice(bounds.priceMax);
    setMaxCarat(bounds.caratMax);
    setOnlySale(false);
    setSort("featured");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 20%, ${category.gemColor}30, transparent 60%)`,
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[1fr_auto] md:px-8">
          <div className="min-w-0">
            <nav className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
              <Link to="/shop" className="hover:text-gold">
                Shop
              </Link>
              <span>/</span>
              <span className="text-gold-soft">{category.name}</span>
            </nav>
            <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">
              {category.planet} · Ratna
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight md:text-6xl">
              <span className="text-gold-gradient">{category.name}</span>
            </h1>
            <p className="mt-2 font-devanagari text-2xl text-foreground/80">{category.hindi}</p>
            <p className="mt-4 max-w-xl text-muted-foreground">
              {category.products.length} certified natural stones — each energised per Vedic
              scriptures, lab-tested, and matched to your birth chart.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto h-44 w-44 md:h-60 md:w-60"
          >
            <div
              className="absolute inset-[-18%] rounded-full opacity-70 blur-3xl"
              style={{
                background: `radial-gradient(circle, ${category.gemColor}80, transparent 70%)`,
              }}
            />
            <motion.img
              src={category.products[0]?.image && !category.products[0].image.includes("shreedevratna.com") ? category.products[0].image : getPlaceholder(category.slug)}
              alt={category.name}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full rounded-full object-cover shadow-[var(--shadow-deep)] ring-1 ring-gold/30"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = getPlaceholder(category.slug);
              }}
            />
            <div className="pointer-events-none absolute inset-[-6%] rounded-full border border-gold/25 animate-spin-slow" />
            <div
              className="pointer-events-none absolute inset-[-14%] rounded-full border border-dashed border-gold/15"
              style={{ animation: "spin-slow 60s linear infinite reverse" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ABOUT / GUIDE */}
      <CategoryGuide category={category} />

      {/* CONTROLS */}
      <div className="sticky top-16 z-40 border-y border-gold/15 bg-ink/70 backdrop-blur-xl md:top-20">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:px-8">
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs uppercase tracking-widest text-gold-soft transition hover:bg-gold/10 lg:hidden"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>
            Filters
          </button>
          <p className="hidden text-xs uppercase tracking-widest text-muted-foreground lg:block">
            {filtered.length} of {category.products.length} pieces
          </p>
          <div className="ml-auto flex items-center gap-2">
            <div className="inline-flex overflow-hidden rounded-full border border-gold/30">
              <button
                onClick={() => setView("grid")}
                aria-label="Grid view — two per row"
                title="2 per row"
                className={`grid h-9 w-9 place-items-center transition ${view === "grid" ? "bg-gold text-ink" : "text-gold-soft hover:bg-gold/10"}`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="3" width="8" height="8" rx="1" />
                  <rect x="13" y="3" width="8" height="8" rx="1" />
                  <rect x="3" y="13" width="8" height="8" rx="1" />
                  <rect x="13" y="13" width="8" height="8" rx="1" />
                </svg>
              </button>
              <button
                onClick={() => setView("single")}
                aria-label="Single column view"
                title="1 per row"
                className={`grid h-9 w-9 place-items-center transition ${view === "single" ? "bg-gold text-ink" : "text-gold-soft hover:bg-gold/10"}`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="4" width="18" height="5" rx="1" />
                  <rect x="3" y="11" width="18" height="5" rx="1" />
                  <rect x="3" y="18" width="18" height="3" rx="1" />
                </svg>
              </button>
            </div>
            <label className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Sort
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-gold/30 bg-ink px-3 py-2 text-xs uppercase tracking-widest text-gold-soft focus:border-gold focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="carat-asc">Carat ↑</option>
              <option value="carat-desc">Carat ↓</option>
              <option value="discount">Biggest discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-40">
            <FilterPanel
              bounds={bounds}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              maxCarat={maxCarat}
              setMaxCarat={setMaxCarat}
              onlySale={onlySale}
              setOnlySale={setOnlySale}
              reset={reset}
              accent={category.gemColor}
            />
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="grid place-items-center rounded-3xl border border-gold/15 bg-surface/30 p-16 text-center">
              <p className="font-display text-2xl text-gold-soft">No stones match your filters</p>
              <button
                onClick={reset}
                className="mt-4 rounded-full border border-gold/40 px-6 py-2 text-xs uppercase tracking-widest text-gold transition hover:bg-gold/10"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              className={
                view === "single"
                  ? "grid gap-4 grid-cols-1 max-w-2xl mx-auto"
                  : "grid gap-4 grid-cols-2"
              }
            >
              {filtered.map((p: Product, i: number) => (
                <ProductCard key={p.id} product={p} category={category} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85svh] overflow-y-auto rounded-t-3xl border-t border-gold/30 bg-ink p-6 lg:hidden"
            >
              <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-gold/40" />
              <FilterPanel
                bounds={bounds}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                maxCarat={maxCarat}
                setMaxCarat={setMaxCarat}
                onlySale={onlySale}
                setOnlySale={setOnlySale}
                reset={reset}
                accent={category.gemColor}
              />
              <button
                onClick={() => setFiltersOpen(false)}
                className="mt-6 w-full rounded-full bg-[image:var(--gradient-gold)] py-4 text-sm uppercase tracking-widest text-ink"
              >
                Show {filtered.length} results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
}

function FilterPanel({
  bounds,
  maxPrice,
  setMaxPrice,
  maxCarat,
  setMaxCarat,
  onlySale,
  setOnlySale,
  reset,
  accent,
}: {
  bounds: { priceMin: number; priceMax: number; caratMin: number; caratMax: number };
  maxPrice: number;
  setMaxPrice: (v: number) => void;
  maxCarat: number;
  setMaxCarat: (v: number) => void;
  onlySale: boolean;
  setOnlySale: (v: boolean) => void;
  reset: () => void;
  accent: string;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl text-gold-soft">Refine</h3>
        <button
          onClick={reset}
          className="text-[10px] uppercase tracking-widest text-gold/70 underline-offset-4 hover:underline"
        >
          Reset
        </button>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <label className="text-[10px] uppercase tracking-[0.3em] text-gold/70">Max price</label>
          <span className="text-sm text-gold-soft">₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={bounds.priceMin}
          max={bounds.priceMax}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[--accent]"
          style={{ ["--accent" as string]: accent }}
        />
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
          <span>₹{bounds.priceMin.toLocaleString("en-IN")}</span>
          <span>₹{bounds.priceMax.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <label className="text-[10px] uppercase tracking-[0.3em] text-gold/70">Max carats</label>
          <span className="text-sm text-gold-soft">{maxCarat} ct</span>
        </div>
        <input
          type="range"
          min={bounds.caratMin}
          max={bounds.caratMax}
          step={0.1}
          value={maxCarat}
          onChange={(e) => setMaxCarat(Number(e.target.value))}
          className="mt-3 w-full accent-[--accent]"
          style={{ ["--accent" as string]: accent }}
        />
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
          <span>{bounds.caratMin} ct</span>
          <span>{bounds.caratMax} ct</span>
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-gold/20 p-3 transition hover:border-gold/40">
        <input
          type="checkbox"
          checked={onlySale}
          onChange={(e) => setOnlySale(e.target.checked)}
          className="h-4 w-4 accent-gold"
        />
        <div className="min-w-0">
          <p className="text-sm text-gold-soft">On sale only</p>
          <p className="text-[10px] text-muted-foreground">Discounted certified pieces</p>
        </div>
      </label>

      <div className="rounded-2xl border border-gold/20 bg-surface/40 p-4">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">Certification</p>
        <p className="mt-1 text-sm text-gold-soft">GIA · GRS · IGI</p>
        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
          Every stone ships with a lab certificate & treatment disclosure.
        </p>
      </div>
    </div>
  );
}

function CategoryGuide({ category }: { category: Category }) {
  const info = getCategoryInfo(category.slug);
  const prices = category.products.map((p) => p.price ?? 0).filter((n) => n > 0);
  const carats = category.products.map((p) => p.carats ?? 0).filter((n) => n > 0);
  const priceMin = prices.length ? Math.min(...prices) : 0;
  const priceMax = prices.length ? Math.max(...prices) : 0;
  const caratMin = carats.length ? Math.min(...carats) : 0;
  const caratMax = carats.length ? Math.max(...carats) : 0;

  const stats = [
    { label: "Pieces in stock", value: `${category.products.length}` },
    { label: "Carat range", value: carats.length ? `${caratMin} – ${caratMax} ct` : "—" },
    {
      label: "Price range",
      value: prices.length
        ? `₹${priceMin.toLocaleString("en-IN")} – ₹${priceMax.toLocaleString("en-IN")}`
        : "On request",
    },
    { label: "Planet", value: category.planet },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-6 md:px-8">
      <div className="rounded-3xl border border-gold/20 bg-surface/40 p-6 md:p-8">
        {info?.intro && (
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/80 md:text-base">
            {info.intro}
          </p>
        )}
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-gold/15 bg-ink/40 p-3">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70">{s.label}</p>
              <p className="mt-1 font-display text-lg text-gold-soft">{s.value}</p>
            </div>
          ))}
        </div>

        {info && (
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-gold/15 bg-ink/30 p-4">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70">
                Recommended carat
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">{info.caratGuide}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-gold/70">Origins</p>
              <p className="mt-1 flex flex-wrap gap-1.5">
                {info.origins.map((o) => (
                  <span
                    key={o}
                    className="rounded-full border border-gold/25 px-2.5 py-0.5 text-[11px] text-gold-soft"
                  >
                    {o}
                  </span>
                ))}
              </p>
            </div>

            <div className="rounded-2xl border border-gold/15 bg-ink/30 p-4 md:col-span-2">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70">Quality tiers</p>
              <ul className="mt-2 space-y-2">
                {info.qualities.map((q) => (
                  <li key={q.tier} className="flex gap-3 text-sm">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>
                      <span className="text-gold-soft">{q.tier}</span>
                      <span className="text-muted-foreground"> — {q.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gold/15 bg-ink/30 p-4">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70">Wear on</p>
              <p className="mt-1 text-sm text-foreground/85">{info.wearFinger}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-gold/70">Best time</p>
              <p className="mt-1 text-sm text-foreground/85">{info.wearDay}</p>
            </div>

            <div className="rounded-2xl border border-gold/15 bg-ink/30 p-4 md:col-span-2">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70">Beej Mantra</p>
              <p className="mt-2 font-devanagari text-xl leading-snug text-gold-soft">
                {info.mantra}
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">
                Chant during dhaaran vidhi. Free consultation with our acharya on WhatsApp before
                purchase.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
