import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCategory, type Category } from "@/lib/catalog";
import { CategoryView, buildCategoryHead } from "@/components/category-view";

const SLUG = "red-coral-moonga-stone";

export const Route = createFileRoute("/red-coral-moonga-stone")({
  loader: () => {
    const category = getCategory(SLUG);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) =>
    loaderData
      ? buildCategoryHead(loaderData.category)
      : { meta: [{ title: "Red Coral (Moonga)" }, { name: "robots", content: "noindex" }] },
  component: CategoryRoute,
});

function CategoryRoute() {
  const { category } = Route.useLoaderData() as { category: Category };
  return <CategoryView category={category} />;
}
