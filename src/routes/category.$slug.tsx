import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getCategory, type Category } from "@/lib/catalog";
import { CategoryView, buildCategoryHead } from "@/components/category-view";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Category not found — Shree Dev Ratna" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return buildCategoryHead(loaderData.category);
  },
  component: CategoryRoute,
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-background text-foreground">
      <div className="text-center">
        <p className="font-display text-3xl text-gold-soft">Category not found</p>
        <Link to="/shop" className="mt-4 inline-block text-gold underline">
          Browse all gems
        </Link>
      </div>
    </div>
  );
}

function CategoryRoute() {
  const { category } = Route.useLoaderData() as { category: Category };
  return <CategoryView category={category} />;
}
