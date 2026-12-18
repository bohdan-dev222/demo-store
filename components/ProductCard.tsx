import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPercentage, formatPrice } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  const price = () => {
    if (product.discountPercentage <= 1) {
      return (
        <p className="mt-2 text-lg font-semibold">
          {formatPrice(product.price)}
        </p>
      );
    }
    return (
      <div className="flex flex-col items-start">
        <p className="mt-2 text-sm font-semibold line-through justify-bottom">
          {formatPrice(product.price)}
        </p>
        <div className="flex">
          <p className="text-lg font-semibold text-red-600">
            {formatPrice(
              product.price * ((100 - product.discountPercentage) / 100),
            )}
          </p>
          <p className="text-sm font-semibold text-red-600 ml-0.5 ">
            {formatPercentage(product.discountPercentage)}
          </p>
        </div>
      </div>
    );
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white p-4">
      <Link href={`/product/${product.id}`} className="block">
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={300}
          className="aspect-square w-full rounded-lg bg-neutral-100 object-contain"
        />
        <h2 className="mt-3 line-clamp-2 min-h-10 text-sm font-medium">
          {product.title}
        </h2>
      </Link>
      {price()}
      <div className="mt-auto pt-3">
        <AddToCartButton disabled={product.stock === 0} />
      </div>
    </article>
  );
}
