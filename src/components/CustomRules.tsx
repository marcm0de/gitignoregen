"use client";

import { Plus } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function CustomRules() {
  const { customRules, setCustomRules } = useStore();

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Plus className="h-4 w-4 text-zinc-400" />
        <h3 className="text-sm font-medium text-zinc-300">Custom Rules</h3>
      </div>
      <textarea
        value={customRules}
        onChange={(e) => setCustomRules(e.target.value)}
        placeholder={"# Add your own rules\n*.secret\n.my-cache/"}
        rows={4}
        className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-zinc-100 font-mono placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 resize-y transition"
      />
    </div>
  );
}
