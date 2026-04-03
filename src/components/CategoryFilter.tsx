"use client";

import { useStore } from "@/store/useStore";
import { categories } from "@/data/templates";

export default function CategoryFilter() {
  const { categoryFilter, setCategoryFilter } = useStore();

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => setCategoryFilter(null)}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
          categoryFilter === null
            ? "bg-emerald-500 text-white"
            : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategoryFilter(categoryFilter === cat ? null : cat)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
            categoryFilter === cat
              ? "bg-emerald-500 text-white"
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
