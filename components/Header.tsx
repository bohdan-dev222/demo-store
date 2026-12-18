"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { SearchBar } from "./SearchBar";

export function Header() {
  const { count } = useCart();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Demo Store
        </Link>
        <Suspense
          fallback={
            <div className="mx-4 flex-1 md:max-w-md">
              <div className="h-9 w-full rounded-lg border border-neutral-300 bg-white" />
            </div>
          }
        >
          <SearchBar />
        </Suspense>
        <div className="flex items-center gap-2 text-sm">
          <span>Кошик</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-neutral-900 px-2 text-xs font-medium text-white">
            {count}
          </span>
        </div>
      </div>
    </header>
  );
}
