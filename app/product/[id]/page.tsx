import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPercentage, formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/products";

export default function ProductPage({ params }: PageProps<"/product/[id]">) {
  return (
    <Suspense fallback={<p className="text-neutral-500">Завантаження товару...</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({
  params,
}: {
  params: PageProps<"/product/[id]">["params"];
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }


  const price = () => {
      if (product.discountPercentage <= 1) {
        return (
          <p className={`mt-2 text-3xl font-semibold ${product.stock === 0 ? "text-neutral-300" : ""}`}>
            {formatPrice(product.price)}
          </p>
        );
      }
      return (
        <div className="flex flex-col items-start">
          <p className={`mt-2 text-sm font-semibold line-through ${product.stock === 0 ? "text-neutral-400" : ""}`}>
            {formatPrice(product.price)}
          </p>
          <div className="flex">
            <p className={`text-3xl font-semibold ${product.stock === 0 ? "text-neutral-300" : "text-red-600"}`}>
              {formatPrice(
                product.price * ((100 - product.discountPercentage) / 100),
              )}
            </p>
            <p className={`text-sm font-semibold ml-0.5 ${product.stock === 0 ? "text-neutral-300" : "text-red-600"}`}>
              {formatPercentage(product.discountPercentage)}
            </p>
          </div>
        </div>
      );
    };

  const getStock = () => {
    if(product.stock === 0)
      return "Немає в наявності"
    if(product.stock <= 5)
      return `Залишилось ${product.stock} шт.`
    return "В наявності"
  }

  return (
    <div>
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Назад до каталогу
      </Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <Image
          src={product.images[0] ?? product.thumbnail}
          alt={product.title}
          width={600}
          height={600}
          priority
          className="aspect-square w-full rounded-xl bg-white object-contain"
        />
        <div>
          {product.brand && (
            <p className="text-sm text-neutral-500">{product.brand}</p>
          )}
          <h1 className="mt-1 text-2xl font-semibold">{product.title}</h1>
          <p className="mt-4 text-neutral-700">{product.description}</p>
          <div className="mt-6">
            <p className="text-xl text-neutral-500 font-semibold">{getStock()}</p>
            {price()}
          </div>
          
          <div className="mt-6">
            <AddToCartButton disabled={product.stock === 0} />
          </div>
        </div>
      </div>
    </div>
  );
}
