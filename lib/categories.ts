import { cacheLife } from "next/cache";
import type { Product } from "./products";

const API_URL = "https://dummyjson.com";

type CategoryProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};


export const getCategories = async () => {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API_URL}/products/category-list`);
  if (!res.ok) {
    throw new Error(`Не вдалося завантажити категорії: ${res.status}`);
  }

  const data: string[] = await res.json();
  return data;
};

export async function getProductByCategory(category: string): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/products/category/${encodeURIComponent(category)}`,
  );
  if (!res.ok) {
    throw new Error(`Не вдалося завантажити товари категорії ${category}: ${res.status}`);
  }

  const data: CategoryProductsResponse = await res.json();
  return data.products;
}
