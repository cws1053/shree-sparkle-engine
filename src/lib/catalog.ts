import raw from "@/data/catalog.json";

export type Product = {
  id: string;
  title: string;
  image: string;
  url: string;
  carats: number | null;
  priceOriginal: number | null;
  price: number | null;
  discount: number | null;
};

export type Category = {
  slug: string;
  name: string;
  planet: string;
  hindi: string;
  color: string;
  gemColor: string;
  products: Product[];
};

// The scraped JSON matches this shape.
export const catalog = raw as unknown as Record<string, Category>;

export const categories: Category[] = Object.values(catalog).sort((a, b) =>
  a.name.localeCompare(b.name),
);

export function getCategory(slug: string): Category | undefined {
  return catalog[slug];
}

export function getProduct(
  id: string,
): { product: Product; category: Category } | undefined {
  for (const cat of categories) {
    const product = cat.products.find((p) => p.id === id);
    if (product) return { product, category: cat };
  }
  return undefined;
}

export function formatPrice(n: number | null | undefined): string {
  if (n == null) return "On request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}
