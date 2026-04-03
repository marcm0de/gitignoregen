"use client";

import { Zap } from "lucide-react";
import { useStore } from "@/store/useStore";
import { presetCombos } from "@/data/templates";

export default function PresetCombos() {
  const { selectMultiple, selectedIds } = useStore();

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Zap className="h-4 w-4 text-amber-400" />
        <h3 className="text-sm font-medium text-zinc-300">Quick Combos</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {presetCombos.map((combo) => {
          const isActive = combo.templateIds.every((id) => selectedIds.has(id));
          return (
            <button
              key={combo.id}
              onClick={() => selectMultiple(combo.templateIds)}
              title={combo.description}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                isActive
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-400"
                  : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"
              }`}
            >
              {combo.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
