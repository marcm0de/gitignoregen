"use client";

import { Check } from "lucide-react";
import { useStore } from "@/store/useStore";
import type { GitIgnoreTemplate } from "@/data/templates";

export default function TemplateCard({ template }: { template: GitIgnoreTemplate }) {
  const { selectedIds, toggleTemplate } = useStore();
  const selected = selectedIds.has(template.id);

  return (
    <button
      onClick={() => toggleTemplate(template.id)}
      className={`group relative flex items-center gap-3 p-3 rounded-lg border text-left transition-all duration-150 ${
        selected
          ? "bg-emerald-500/10 border-emerald-500/50 ring-1 ring-emerald-500/30"
          : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600 hover:bg-zinc-800"
      }`}
    >
      <span className="text-xl flex-shrink-0">{template.icon}</span>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium truncate ${selected ? "text-emerald-400" : "text-zinc-200"}`}>
          {template.name}
        </p>
        <p className="text-xs text-zinc-500">{template.category}</p>
      </div>
      {selected && (
        <Check className="h-4 w-4 text-emerald-400 flex-shrink-0" />
      )}
    </button>
  );
}
