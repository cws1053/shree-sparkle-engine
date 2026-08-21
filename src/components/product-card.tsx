import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useCart } from "@/lib/cart";
import { formatPrice, type Category, type Product } from "@/lib/catalog";
import { getPlaceholder } from "@/lib/placeholders";

export function ProductCard({
  product,
  category,
  index = 0,
}: {
  product: Product;
  category: Category;
  index?: number;
}) {
  const { add } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 6) * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold/15 bg-surface/40 backdrop-blur-sm transition hover:border-gold/40 hover:shadow-[0_20px_60px_-20px_var(--tw-shadow-color)]"
      style={{ ["--tw-shadow-color" as string]: category.gemColor + "80" }}
    >
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative block aspect-square overflow-hidden bg-ink"
      >
        <div
          className="absolute inset-0 opacity-40 transition group-hover:opacity-70"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${category.gemColor}55, transparent 65%)`,
          }}
        />
        <img
          src={product.image && !product.image.includes("shreedevratna.com") ? product.image : getPlaceholder(category.slug)}
          alt={product.title}
          loading="lazy"
          className="relative h-full w-full object-cover transition duration-700 group-hover:scale-110"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = getPlaceholder(category.slug);
          }}
        />
        {product.discount ? (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-ink">
            −{product.discount}%
          </span>
        ) : null}
        <span className="absolute right-3 top-3 rounded-full border border-gold/40 bg-ink/70 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold-soft backdrop-blur">
          Certified
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">{category.name}</p>
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="line-clamp-2 min-h-[2.5rem] font-display text-base leading-tight text-gold-soft transition hover:text-gold"
        >
          {product.title}
        </Link>
        {product.carats != null && (
          <p className="text-xs text-muted-foreground">{product.carats} ct</p>
        )}
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-lg text-gold-gradient">
            {formatPrice(product.price)}
          </span>
          {product.priceOriginal && product.priceOriginal !== product.price && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.priceOriginal)}
            </span>
          )}
        </div>
        <button
          onClick={() => add(product, category.slug)}
          className="mt-3 w-full rounded-full border border-gold/40 py-2.5 text-xs uppercase tracking-widest text-gold-soft transition hover:bg-gold hover:text-ink"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
