"use client";

import { useCart } from "./CartProvider";

export function AddToCartButton({ disabled = false }: { disabled?: boolean }) {
  const { add } = useCart();

  return (
    <button
      type="button"
      onClick={disabled ? undefined : add}
      disabled={disabled}
      className={`inline-block whitespace-nowrap rounded-lg px-10 py-2.5 text-sm font-medium ${
        disabled
          ? "cursor-not-allowed bg-neutral-300 text-neutral-500"
          : "bg-neutral-900 text-white hover:bg-neutral-700"
      }`}
    >
      У кошик
    </button>
  );
}
