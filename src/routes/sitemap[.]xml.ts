import { createFileRoute } from "@tanstack/react-router";
import { categories } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";

const STATIC_PATHS = ["/", "/shop", "/contact", "/refund-returns", "/privacy-policy"];

function buildSitemap() {
  const urls = [
    ...STATIC_PATHS,
    ...categories.map((c) => `/${c.slug}`),
    ...categories.map((c) => `/category/${c.slug}`),
    ...categories.flatMap((c) => c.products.map((p) => `/product/${p.id}`)),
  ];
  const body = urls
    .map(
      (u) =>
        `  <url><loc>${SITE_URL}${u}</loc><changefreq>weekly</changefreq><priority>${
          u === "/" ? "1.0" : u.startsWith("/product/") ? "0.6" : "0.8"
        }</priority></url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
