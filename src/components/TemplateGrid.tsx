"use client";

import { useStore } from "@/store/useStore";
import { templates } from "@/data/templates";
import TemplateCard from "./TemplateCard";

export default function TemplateGrid() {
  const { searchQuery, categoryFilter } = useStore();

  const filtered = templates.filter((t) => {
    const matchSearch =
      !searchQuery ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = !categoryFilter || t.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  if (filtered.length === 0) {
    return (
      <div className="text-center py-8 text-zinc-500 text-sm">
        No templates found. Try a different search.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
      {filtered.map((t) => (
        <TemplateCard key={t.id} template={t} />
      ))}
    </div>
  );
}
