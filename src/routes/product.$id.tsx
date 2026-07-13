import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { ProductCard } from "@/components/product-card";
import { getProduct, formatPrice, type Product, type Category } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const found = getProduct(params.id);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Product not found" },
          { name: "robots", content: "noindex" },
        ],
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
        <Link to="/shop" className="mt-4 inline-block text-gold underline">Back to shop</Link>
      </div>
    </div>
  ),
});

function ProductPage() {
  const { product, category } = Route.useLoaderData() as { product: Product; category: Category };
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const related = category.products.filter((p: Product) => p.id !== product.id).slice(0, 4);

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in this stone: ${product.title} (/product/${product.id})`,
  );

  const handleAdd = () => {
    add(product, category.slug, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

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
            <Link to="/shop" className="hover:text-gold">Shop</Link>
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
                  src={product.image}
                  alt={product.title}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative aspect-square w-full object-cover"
                />
                {product.discount ? (
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
                    Save {product.discount}%
                  </span>
                ) : null}
              </div>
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
                  {formatPrice(product.price)}
                </span>
                {product.priceOriginal && product.priceOriginal !== product.price && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.priceOriginal)}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Inclusive of all taxes · Certificate included
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-gold/30">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="grid h-11 w-11 place-items-center text-gold-soft hover:bg-gold/10"
                      aria-label="Decrease quantity"
                    >−</button>
                    <span className="min-w-8 text-center text-sm text-gold-soft">{qty}</span>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      className="grid h-11 w-11 place-items-center text-gold-soft hover:bg-gold/10"
                      aria-label="Increase quantity"
                    >+</button>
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
                  <span className="text-gold-soft">Origin:</span> Hand-selected from
                  the world's finest mines — Colombia, Ceylon, Burma, Kashmir,
                  and beyond, appropriate to this ratna.
                </p>
                <p>
                  <span className="text-gold-soft">Energisation:</span> Consecrated
                  as per Vedic scriptures on the appropriate <em>hora</em> before shipping.
                </p>
                <p>
                  <span className="text-gold-soft">Guidance:</span> This{" "}
                  {category.name} is the ratna of <em>{category.planet}</em>. Wear
                  only after horoscope match — our Jyotish will guide you.
                </p>
              </div>
            </div>
          </div>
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

      <SiteFooter />
    </div>
  );
}
