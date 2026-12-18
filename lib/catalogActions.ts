"use server";

import { getProductByCategory } from "./categories";
import { getProducts, searchProducts } from "./products";

export async function fetchCatalogProducts(category?: string) {
  return category ? getProductByCategory(category) : [];
}

export async function fetchCatalogSearch(query: string) {
  return searchProducts(query);
}

export async function fetchAllCatalogProducts() {
  return getProducts();
}
