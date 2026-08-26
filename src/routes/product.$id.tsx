import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getPlaceholder } from "@/lib/placeholders";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { ProductCard } from "@/components/product-card";
import { getProduct, formatPrice, type Product, type Category } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import {
  METAL_RATES,
  SETTING_WEIGHTS,
  SETTING_LABELS,
  RING_SIZES,
  metalCost,
  RUDRAKSHA_FORMS,
  RUDRAKSHA_STRINGS,
  RUDRAKSHA_SIZES,
  rudrakshaCost,
  type MetalKey,
  type SettingKey,
  type RudrakshaFormKey,
  type RudrakshaStringKey,
} from "@/lib/metal-prices";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const found = getProduct(params.id);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product, category } = loaderData;
    const title = `${product.title} — ${category.name}`;
    const desc = `Certified natural ${category.name} — ${product.carats ?? ""} ct. Lab-tested & energised. Ships worldwide.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: product.image },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background">
      <div className="text-center text-foreground">
        <p className="font-display text-3xl text-gold-soft">Stone not found</p>
        <Link to="/shop" className="mt-4 inline-block text-gold underline">
          Back to shop
        </Link>
      </div>
    </div>
  ),
});

function ProductPage() {
  const { product, category } = Route.useLoaderData() as { product: Product; category: Category };
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const isRudraksha = category.slug === "rudraksha";

  // Gemstone state
  const [setting, setSetting] = useState<SettingKey>("loose");
  const [metal, setMetal] = useState<MetalKey>("gold22");
  const [ringSize, setRingSize] = useState<string>("14");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Rudraksha state
  const [rForm, setRForm] = useState<RudrakshaFormKey>("bead");
  const [rString, setRString] = useState<RudrakshaStringKey>("thread");
  const [rSize, setRSize] = useState<string>("M");

  const gemMetalPrice = useMemo(() => metalCost(setting, metal), [setting, metal]);
  const rudrakshaPrice = useMemo(() => rudrakshaCost(rForm, rString), [rForm, rString]);
  const addOnPrice = isRudraksha ? rudrakshaPrice : gemMetalPrice;
  const unitPrice = (product.price ?? 0) + addOnPrice;
  const settingWeight = SETTING_WEIGHTS[setting];

  const related = category.products.filter((p: Product) => p.id !== product.id).slice(0, 4);

  const variantSummary = isRudraksha
    ? `${RUDRAKSHA_FORMS[rForm].label} · ${RUDRAKSHA_STRINGS[rString].label}${rForm === "bracelet" ? ` · Size ${rSize}` : ""}`
    : `${SETTING_LABELS[setting]}${setting !== "loose" ? ` in ${METAL_RATES[metal].label}` : ""}${setting === "ring" ? ` · Size ${ringSize}` : ""}`;

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in this: ${product.title} (/product/${product.id})\n${variantSummary}`,
  );

  const handleAdd = () => {
    const variant = isRudraksha
      ? {
          setting: RUDRAKSHA_FORMS[rForm].label,
          metal: RUDRAKSHA_STRINGS[rString].label,
          ringSize: rForm === "bracelet" ? rSize : undefined,
          metalCost: rudrakshaPrice,
        }
      : {
          setting: SETTING_LABELS[setting],
          metal: setting === "loose" ? undefined : METAL_RATES[metal].label,
          ringSize: setting === "ring" ? ringSize : undefined,
          metalCost: gemMetalPrice,
        };
    add(product, category.slug, qty, variant, unitPrice);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const gallery = (product.images?.length ? product.images : [product.image]).filter(Boolean);
  const mainImage = gallery[activeImg] || product.image || getPlaceholder(category.slug);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <section className="relative pt-28 pb-16 md:pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 30% 10%, ${category.gemColor}25, transparent 60%)`,
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 md:px-8">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
            <Link to="/shop" className="hover:text-gold">
              Shop
            </Link>
            <span>/</span>
            <Link to="/category/$slug" params={{ slug: category.slug }} className="hover:text-gold">
              {category.name}
            </Link>
            <span>/</span>
            <span className="truncate text-gold-soft">{product.title}</span>
          </nav>

          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-surface/40 backdrop-blur">
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${category.gemColor}55, transparent 70%)`,
                  }}
                />
                <motion.img
                  key={mainImage}
                  src={mainImage}
                  alt={product.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative aspect-square w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = getPlaceholder(category.slug);
                  }}
                />
                {product.discount ? (
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
                    Save {product.discount}%
                  </span>
                ) : null}
              </div>
              {gallery.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {gallery.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setActiveImg(i)}
                      aria-label={`View image ${i + 1}`}
                      className={`h-16 w-16 overflow-hidden rounded-xl border transition ${
                        i === activeImg
                          ? "border-gold shadow-[var(--shadow-gold)]"
                          : "border-gold/20 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${product.title} view ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
                <div className="rounded-xl border border-gold/15 p-3">
                  <p className="text-gold-soft">Lab</p>
                  <p className="mt-1">Certified</p>
                </div>
                <div className="rounded-xl border border-gold/15 p-3">
                  <p className="text-gold-soft">Free</p>
                  <p className="mt-1">Shipping</p>
                </div>
                <div className="rounded-xl border border-gold/15 p-3">
                  <p className="text-gold-soft">7-Day</p>
                  <p className="mt-1">Return</p>
                </div>
              </div>
            </motion.div>

            {/* INFO */}
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">
                {category.planet} · {category.hindi}
              </p>
              <h1 className="mt-2 font-display text-3xl leading-tight md:text-5xl">
                <span className="text-gold-gradient">{product.title}</span>
              </h1>
              {product.carats != null && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold/30 px-3 py-1 text-xs uppercase tracking-widest text-gold-soft">
                  {product.carats} carats
                </p>
              )}

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-4xl text-gold-gradient">
                  {formatPrice(unitPrice)}
                </span>
                {product.priceOriginal &&
                  product.priceOriginal !== product.price &&
                  addOnPrice === 0 && (
                    <span className="text-lg text-muted-foreground line-through">
                      {formatPrice(product.priceOriginal)}
                    </span>
                  )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {isRudraksha
                  ? rForm === "bead" && rString === "thread"
                    ? "Loose energised bead · Free red mauli included · Certificate of authenticity"
                    : `Bead ${formatPrice(product.price)} + ${RUDRAKSHA_FORMS[rForm].label} in ${RUDRAKSHA_STRINGS[rString].label} ${formatPrice(rudrakshaPrice)}`
                  : setting === "loose"
                    ? "Loose stone · Inclusive of all taxes · Certificate included"
                    : `Gemstone ${formatPrice(product.price)} + ${METAL_RATES[metal].label} setting ${formatPrice(gemMetalPrice)} (${settingWeight}g @ ₹${METAL_RATES[metal].pricePerGram.toLocaleString("en-IN")}/g · live market rate)`}
              </p>

              {isRudraksha ? (
                <>
                  {/* Rudraksha form selector */}
                  <div className="mt-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                      Choose form
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
                      {(Object.keys(RUDRAKSHA_FORMS) as RudrakshaFormKey[]).map((f) => (
                        <button
                          key={f}
                          onClick={() => setRForm(f)}
                          className={`rounded-2xl border px-3 py-3 text-center text-xs uppercase tracking-widest transition ${
                            rForm === f
                              ? "border-gold bg-gold/15 text-gold shadow-[0_0_20px_-6px_var(--color-gold)]"
                              : "border-gold/25 text-gold-soft hover:border-gold/60"
                          }`}
                        >
                          <span className="block text-lg" aria-hidden>
                            {RUDRAKSHA_FORMS[f].icon}
                          </span>
                          <span className="mt-1 block leading-tight">
                            {RUDRAKSHA_FORMS[f].label}
                          </span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[10px] text-muted-foreground">
                      {RUDRAKSHA_FORMS[rForm].note}
                    </p>
                  </div>

                  {/* Rudraksha stringing / capping */}
                  <div className="mt-6">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                      Stringing / capping
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {(Object.keys(RUDRAKSHA_STRINGS) as RudrakshaStringKey[]).map((s) => {
                        const c = rudrakshaCost(rForm, s);
                        return (
                          <button
                            key={s}
                            onClick={() => setRString(s)}
                            className={`rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                              rString === s
                                ? "border-gold bg-gold/10 text-gold"
                                : "border-gold/25 text-gold-soft hover:border-gold/60"
                            }`}
                          >
                            <span className="block font-medium">{RUDRAKSHA_STRINGS[s].label}</span>
                            <span className="mt-0.5 block text-[10px] text-muted-foreground">
                              +{formatPrice(c)} · {RUDRAKSHA_STRINGS[s].note}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[10px] text-muted-foreground">
                      * Metal capping updates with today's bullion market rate.
                    </p>
                  </div>

                  {/* Bracelet size */}
                  <AnimatePresence>
                    {rForm === "bracelet" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 overflow-hidden"
                      >
                        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                          Bracelet size
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
                          {RUDRAKSHA_SIZES.map((r) => (
                            <button
                              key={r.size}
                              onClick={() => setRSize(r.size)}
                              className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                                rSize === r.size
                                  ? "border-gold bg-gold/10 text-gold"
                                  : "border-gold/25 text-gold-soft hover:border-gold/60"
                              }`}
                            >
                              <span className="block font-medium">
                                {r.size} · {r.label}
                              </span>
                              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                                {r.note}
                              </span>
                            </button>
                          ))}
                        </div>
                        <p className="mt-2 text-[10px] text-muted-foreground">
                          Custom size? Mention wrist measurement on WhatsApp — no extra cost.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <>
                  {/* Gemstone Setting selector */}
                  <div className="mt-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                      Choose setting
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {(["loose", "ring", "pendant"] as SettingKey[]).map((s) => (
                        <button
                          key={s}
                          onClick={() => setSetting(s)}
                          className={`rounded-2xl border px-3 py-3 text-center text-xs uppercase tracking-widest transition ${
                            setting === s
                              ? "border-gold bg-gold/15 text-gold shadow-[0_0_20px_-6px_var(--color-gold)]"
                              : "border-gold/25 text-gold-soft hover:border-gold/60"
                          }`}
                        >
                          <span className="block text-lg" aria-hidden>
                            {s === "loose" ? "◈" : s === "ring" ? "⌾" : "◐"}
                          </span>
                          <span className="mt-1 block">{SETTING_LABELS[s]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Metal selector */}
                  <AnimatePresence>
                    {setting !== "loose" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 overflow-hidden"
                      >
                        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                          Choose metal
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {(Object.keys(METAL_RATES) as MetalKey[]).map((m) => {
                            const cost = metalCost(setting, m);
                            return (
                              <button
                                key={m}
                                onClick={() => setMetal(m)}
                                className={`rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                                  metal === m
                                    ? "border-gold bg-gold/10 text-gold"
                                    : "border-gold/25 text-gold-soft hover:border-gold/60"
                                }`}
                              >
                                <span className="block font-medium">{METAL_RATES[m].label}</span>
                                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                                  +{formatPrice(cost)} · ₹
                                  {METAL_RATES[m].pricePerGram.toLocaleString("en-IN")}/g
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-2 text-[10px] text-muted-foreground">
                          * Gold & silver update with today's bullion market rate.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Ring size */}
                  <AnimatePresence>
                    {setting === "ring" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 overflow-hidden"
                      >
                        <div className="flex items-baseline justify-between">
                          <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                            Ring size (Indian)
                          </p>
                          <button
                            onClick={() => setSizeGuideOpen(true)}
                            className="text-[11px] uppercase tracking-widest text-gold underline-offset-4 hover:underline"
                          >
                            How to measure ↗
                          </button>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {RING_SIZES.map((r) => (
                            <button
                              key={r.size}
                              onClick={() => setRingSize(r.size)}
                              className={`min-w-11 rounded-full border px-3 py-2 text-xs transition ${
                                ringSize === r.size
                                  ? "border-gold bg-gold text-ink"
                                  : "border-gold/25 text-gold-soft hover:border-gold/60"
                              }`}
                              title={`${r.mmDiameter} mm inner diameter`}
                            >
                              {r.size}
                            </button>
                          ))}
                        </div>
                        <p className="mt-2 text-[10px] text-muted-foreground">
                          Custom size? Mention it on WhatsApp — no extra cost.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-gold/30">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="grid h-11 w-11 place-items-center text-gold-soft hover:bg-gold/10"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm text-gold-soft">{qty}</span>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      className="grid h-11 w-11 place-items-center text-gold-soft hover:bg-gold/10"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={handleAdd}
                    className="flex-1 rounded-full bg-[image:var(--gradient-gold)] py-4 text-sm font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)] transition hover:scale-[1.02]"
                  >
                    {added ? "✓ Added to cart" : "Add to Cart"}
                  </button>
                </div>
                <a
                  href={`https://wa.me/919664593780?text=${whatsappMsg}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 py-4 text-sm uppercase tracking-widest text-gold-soft transition hover:bg-gold/10"
                >
                  ⌾ Ask a Jyotish · WhatsApp
                </a>
              </div>

              <div className="mt-10 space-y-3 border-t border-gold/15 pt-6 text-sm leading-relaxed text-muted-foreground">
                <p>
                  <span className="text-gold-soft">Origin:</span> Hand-selected from the world's
                  finest mines — Colombia, Ceylon, Burma, Kashmir, and beyond, appropriate to this
                  ratna.
                </p>
                <p>
                  <span className="text-gold-soft">Energisation:</span> Consecrated as per Vedic
                  scriptures on the appropriate <em>hora</em> before shipping.
                </p>
                <p>
                  <span className="text-gold-soft">Guidance:</span> This {category.name} is the
                  ratna of <em>{category.planet}</em>. Wear only after horoscope match — our Jyotish
                  will guide you.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Deep details */}
        <div className="mx-auto mt-20 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          <DetailCard title="Astrological Benefits" icon="✧">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>
                ◈ Strengthens <span className="text-gold-soft">{category.planet}</span> in your
                kundli.
              </li>
              <li>
                ◈ Enhances the qualities associated with {category.name} — clarity, courage,
                prosperity.
              </li>
              <li>◈ Balances doshas caused by an afflicted planet.</li>
              <li>◈ Recommended after a Jyotish reading of your birth chart.</li>
            </ul>
          </DetailCard>

          <DetailCard title="Dhaaran Vidhi (Wearing Ritual)" icon="🪔">
            <ol className="space-y-1.5 text-sm text-muted-foreground [counter-reset:step]">
              <li>
                1. Wear on the auspicious day & hora of{" "}
                <span className="text-gold-soft">{category.planet}</span>.
              </li>
              <li>2. Cleanse in raw milk, Ganga jal, honey, curd, ghee (panchamrit).</li>
              <li>3. Chant the beej mantra 108 times.</li>
              <li>4. Wear on the correct finger in the recommended metal.</li>
              <li>5. Feed a Brahmin / donate after siddhi.</li>
            </ol>
          </DetailCard>

          <DetailCard title="Certification & Purity" icon="◈">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>◈ Lab-tested at IGI / GRS / GIA where applicable.</li>
              <li>◈ 100% natural — no heat / no dye disclosed transparently.</li>
              <li>◈ Certificate & tamper-proof packaging included.</li>
              <li>◈ Buyback / re-certification available.</li>
            </ul>
          </DetailCard>

          <DetailCard title="Product Specs" icon="◐">
            <dl className="grid grid-cols-2 gap-y-2 text-sm">
              <SpecRow k="Stone" v={category.name.split(" (")[0]} />
              <SpecRow k="Sanskrit" v={category.hindi} />
              <SpecRow k="Planet" v={category.planet} />
              <SpecRow k="Carats" v={product.carats ? `${product.carats} ct` : "—"} />
              <SpecRow k="Origin" v="Ethically sourced" />
              <SpecRow k="Treatment" v="Natural" />
            </dl>
          </DetailCard>

          <DetailCard title="Who Should Wear" icon="ॐ">
            <p className="text-sm text-muted-foreground">
              Wear only after our Jyotish confirms that{" "}
              <span className="text-gold-soft">{category.planet}</span> is a beneficial planet in
              your kundli — position, dasha, and yogas all matter.
              <br />
              <br />
              Not sure?{" "}
              <a href="https://wa.me/919664593780" className="text-gold underline">
                Chat with an Acharya
              </a>{" "}
              or tap the ॥ button to consult our AI advisor.
            </p>
          </DetailCard>

          <DetailCard title="Shipping & Returns" icon="✈">
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>◈ Free insured shipping across India.</li>
              <li>◈ Worldwide delivery in 5–9 business days.</li>
              <li>◈ 7-day return on unworn, unenergised stones.</li>
              <li>◈ COD available on select PIN codes.</li>
            </ul>
          </DetailCard>
        </div>

        {/* Trust strip */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 rounded-2xl border border-gold/20 bg-card p-6 md:grid-cols-4">
          {[
            ["10,000+", "Happy seekers"],
            ["4.9 / 5", "Google reviews"],
            ["15+ yrs", "Vedic lineage"],
            ["100%", "Certified natural"],
          ].map(([n, t]) => (
            <div key={t} className="text-center">
              <p className="font-display text-2xl text-gold-gradient">{n}</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl text-gold-soft md:text-3xl">
              More {category.name}
            </h2>
            <Link
              to="/category/$slug"
              params={{ slug: category.slug }}
              className="text-xs uppercase tracking-widest text-gold hover:tracking-[0.35em]"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p: Product, i: number) => (
              <ProductCard key={p.id} product={p} category={category} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Ring size guide modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="fixed inset-x-4 top-16 z-50 mx-auto max-h-[85svh] max-w-lg overflow-y-auto rounded-3xl border border-gold/30 bg-ink p-6 shadow-2xl md:inset-x-auto md:left-1/2 md:-translate-x-1/2"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl text-gold-gradient">Ring size guide</h3>
                <button
                  onClick={() => setSizeGuideOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-gold-soft hover:bg-gold/10"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm text-muted-foreground">
                <div className="rounded-2xl border border-gold/20 p-4">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gold/70">
                    Method 1 — String
                  </p>
                  <ol className="space-y-1.5">
                    <li>1. Wrap a thin string around the base of the finger.</li>
                    <li>2. Mark where the string overlaps.</li>
                    <li>3. Measure the length in mm — that's the inner circumference.</li>
                    <li>4. Match it to the chart below.</li>
                  </ol>
                </div>
                <div className="rounded-2xl border border-gold/20 p-4">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gold/70">
                    Method 2 — Existing ring
                  </p>
                  <ol className="space-y-1.5">
                    <li>1. Take a ring that already fits comfortably.</li>
                    <li>2. Measure its inner diameter in mm.</li>
                    <li>3. Match the mm value to the Indian size column.</li>
                  </ol>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Tip: measure at the end of the day when fingers are slightly larger. For a
                  knuckle-wide finger, pick one size larger.
                </p>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-gold/20">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gold/10 text-[10px] uppercase tracking-widest text-gold-soft">
                    <tr>
                      <th className="p-2.5">India</th>
                      <th className="p-2.5">Inner Ø (mm)</th>
                      <th className="p-2.5">Circumference (mm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RING_SIZES.map((r) => (
                      <tr key={r.size} className="border-t border-gold/10 text-muted-foreground">
                        <td className="p-2.5 text-gold-soft">{r.size}</td>
                        <td className="p-2.5">{r.mmDiameter}</td>
                        <td className="p-2.5">{r.mmCircumference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 rounded-xl border border-gold/25 bg-gold/5 p-3 text-[11px] leading-relaxed text-gold-soft">
                Need a size not listed? Send us your circumference in mm on WhatsApp — we craft
                custom sizes at no extra charge.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
}

function DetailCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      className="rounded-2xl border border-gold/20 bg-card p-6 backdrop-blur"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-ink">
          {icon}
        </span>
        <h3 className="font-display text-lg text-foreground">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <>
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="text-right text-gold-soft">{v}</dd>
    </>
  );
}
