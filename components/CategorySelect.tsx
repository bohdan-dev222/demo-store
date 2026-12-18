"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function CategorySelect({
  categories,
  initialCategory = "default",
  disabled = false,
  onCategoryChange,
}: {
  categories: string[];
  initialCategory?: string;
  disabled?: boolean;
  onCategoryChange: (category: string) => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    if (query) {
      setSelectedCategory("default");
    } else {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory, query]);

  const handleChange = (category: string) => {
    setSelectedCategory(category);

    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");

    if (category === "default") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    const nextUrl = params.size > 0 ? `/?${params.toString()}` : "/";
    router.push(nextUrl);
    onCategoryChange(category);
  };

  return (
    <div className="mb-6 flex items-center rounded-lg border border-neutral-300 bg-white p-1 md:flex-col md:items-stretch md:gap-1 md:p-2">
      <span className="px-3 text-sm font-medium md:py-2">Категорія:</span>
      <select
        value={selectedCategory}
        onChange={(event) => handleChange(event.target.value)}
        disabled={disabled}
        className="ml-auto rounded-md border-0 bg-white px-3 py-2 text-sm outline-none md:ml-0 md:w-full"
      >
        <option value="default">Усі категорії</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
