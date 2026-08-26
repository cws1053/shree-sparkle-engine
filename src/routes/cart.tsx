import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Shree Dev Ratna" },
      { name: "description", content: "Review your selected gemstones and request a quote." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, count, setQty, remove, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const whatsappMsg = mounted
    ? encodeURIComponent(
        `Hi, I'd like a quote for:\n\n${items
          .map((i, idx) => {
            const v = i.variant;
            const opts = v
              ? ` [${[v.setting, v.metal, v.ringSize && `Ring size ${v.ringSize}`].filter(Boolean).join(" · ")}]`
              : "";
            return `${idx + 1}. ${i.title}${opts} × ${i.qty} — ${formatPrice((i.price ?? 0) * i.qty)}`;
          })
          .join("\n")}\n\nSubtotal: ${formatPrice(subtotal)}\n\nThank you.`,
      )
    : "";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <section className="relative pt-28 pb-16 md:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,oklch(0.3_0.15_320/.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-4 md:px-8">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">Your Selection</p>
            <h1 className="mt-2 font-display text-4xl leading-tight md:text-6xl">
              <span className="text-gold-gradient">Sacred Cart</span>
            </h1>
            {mounted && (
              <p className="mt-2 text-muted-foreground">
                {count === 0
                  ? "Your cart is empty — the right gem awaits."
                  : `${count} ${count === 1 ? "stone" : "stones"} · ${formatPrice(subtotal)}`}
              </p>
            )}
          </div>

          {!mounted ? null : items.length === 0 ? (
            <div className="grid place-items-center rounded-3xl border border-gold/20 bg-surface/30 p-16 text-center">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-gold/30 text-4xl text-gold">
                ◈
              </div>
              <p className="mt-6 font-display text-2xl text-gold-soft">Nothing here yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Browse the nine sacred navratna and find your ratna.
              </p>
              <Link
                to="/shop"
                className="mt-6 rounded-full bg-[image:var(--gradient-gold)] px-8 py-3 text-xs font-medium uppercase tracking-widest text-ink"
              >
                Explore Gems
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="grid grid-cols-[80px_1fr] gap-4 rounded-2xl border border-gold/15 bg-surface/40 p-3 backdrop-blur sm:grid-cols-[110px_1fr_auto] sm:p-4"
                    >
                      <Link
                        to="/product/$id"
                        params={{ id: item.productId }}
                        className="relative overflow-hidden rounded-xl bg-ink"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="aspect-square h-full w-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          to="/product/$id"
                          params={{ id: item.productId }}
                          className="line-clamp-2 font-display text-base text-gold-soft hover:text-gold"
                        >
                          {item.title}
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground capitalize">
                          {item.categorySlug.replace(/-/g, " ")}
                        </p>
                        {item.variant && (
                          <p className="mt-1 text-[11px] text-gold/70">
                            {[
                              item.variant.setting,
                              item.variant.metal,
                              item.variant.ringSize && `Size ${item.variant.ringSize}`,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <div className="inline-flex items-center rounded-full border border-gold/30">
                            <button
                              onClick={() => setQty(item.id, item.qty - 1)}
                              className="grid h-9 w-9 place-items-center text-gold-soft hover:bg-gold/10"
                              aria-label="Decrease"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center text-xs text-gold-soft">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => setQty(item.id, item.qty + 1)}
                              className="grid h-9 w-9 place-items-center text-gold-soft hover:bg-gold/10"
                              aria-label="Increase"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => remove(item.id)}
                            className="text-[10px] uppercase tracking-widest text-muted-foreground underline-offset-4 hover:text-gold hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end sm:justify-center">
                        <span className="font-display text-lg text-gold-gradient">
                          {formatPrice((item.price ?? 0) * item.qty)}
                        </span>
                        {item.qty > 1 && item.price != null && (
                          <span className="text-[10px] text-muted-foreground">
                            {formatPrice(item.price)} each
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <button
                  onClick={clear}
                  className="mt-2 text-[11px] uppercase tracking-widest text-muted-foreground hover:text-gold"
                >
                  Clear cart
                </button>
              </div>

              <aside className="lg:sticky lg:top-28 h-fit rounded-3xl border border-gold/25 bg-surface/50 p-6 backdrop-blur">
                <h2 className="font-display text-xl text-gold-soft">Order summary</h2>
                <div className="mt-5 space-y-3 border-b border-gold/15 pb-5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-gold-soft">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-gold-soft">Free</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Certificate</span>
                    <span className="text-gold-soft">Included</span>
                  </div>
                </div>
                <div className="flex items-baseline justify-between py-5">
                  <span className="text-xs uppercase tracking-widest text-gold/70">Total</span>
                  <span className="font-display text-3xl text-gold-gradient">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full rounded-full bg-[image:var(--gradient-gold)] py-4 text-center text-sm font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)] transition hover:scale-[1.02]"
                >
                  Proceed to Checkout
                </Link>
                <a
                  href={`https://wa.me/919664593780?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block w-full rounded-full border border-gold/40 py-4 text-center text-sm uppercase tracking-widest text-gold-soft transition hover:bg-gold/10"
                >
                  Request Quote · WhatsApp
                </a>
                <a
                  href="tel:919664593780"
                  className="mt-3 block w-full rounded-full border border-gold/40 py-4 text-center text-sm uppercase tracking-widest text-gold-soft transition hover:bg-gold/10"
                >
                  ☎ Call to order
                </a>
                <p className="mt-4 text-center text-[11px] leading-relaxed text-muted-foreground">
                  A Jyotish consultant will confirm horoscope match & finalise your order.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
