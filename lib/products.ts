import { cacheLife } from "next/cache";

// Документація API: https://dummyjson.com/docs/products
const API_URL = "https://dummyjson.com";

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
};

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API_URL}/products?limit=30`);

  if (!res.ok) {
    throw new Error(`Не вдалося завантажити товари: ${res.status}`);
  }

  const data: ProductsResponse = await res.json();
  return data.products;
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Не вдалося завантажити товар ${id}: ${res.status}`);
  }
  return res.json();
}

export async function searchProducts(query: string): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const params = new URLSearchParams({ q: query });
  const res = await fetch(`${API_URL}/products/search?${params}`);
  if (!res.ok) {
    throw new Error(`Не вдалося знайти товари за запитом ${query}: ${res.status}`);
  }

  const data: ProductsResponse = await res.json();
  return data.products;
}
