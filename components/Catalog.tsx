"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  fetchAllCatalogProducts,
  fetchCatalogProducts,
  fetchCatalogSearch,
} from "@/lib/catalogActions";
import { CategorySelect } from "./CategorySelect";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/products";

export function Catalog({
  products,
  categories,
  initialCategory = "default",
}: {
  products: Product[];
  categories: string[];
  initialCategory?: string;
}) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const [displayedProducts, setDisplayedProducts] = useState(
    initialCategory === "default"
      ? products
      : products,
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setDisplayedProducts(products);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    fetchCatalogSearch(query)
      .then((nextProducts) => {
        if (!cancelled) {
          setDisplayedProducts(nextProducts);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  const handleCategoryChange = async (category: string) => {
    setIsLoading(true);
    try {
      const nextProducts =
        category === "default"
          ? await fetchAllCatalogProducts()
          : await fetchCatalogProducts(category);
      setDisplayedProducts(nextProducts);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="md:grid md:grid-cols-[280px_minmax(0,1fr)] md:items-start md:gap-6">
      <CategorySelect
        categories={categories}
        initialCategory={initialCategory}
        disabled={isLoading}
        onCategoryChange={handleCategoryChange}
      />
      <div className="grid grid-cols-[repeat(2,1fr)] gap-1 md:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
