import { Suspense } from "react";
import { Catalog } from "@/components/Catalog";
import { getCategories, getProductByCategory } from "@/lib/categories";
import { getProducts } from "@/lib/products";

export default function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<p className="text-neutral-500">Завантаження каталогу...</p>}>
      <CatalogPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function CatalogPageContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const initialCategory =
    typeof category === "string" ? category : "default";
  const products =
    initialCategory === "default"
      ? await getProducts()
      : await getProductByCategory(initialCategory);
  const categories = await getCategories();

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Каталог</h1>
      <Catalog
        products={products}
        categories={categories}
        initialCategory={initialCategory}
      />
    </>
  );
}
