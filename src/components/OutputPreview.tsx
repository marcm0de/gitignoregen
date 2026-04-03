"use client";

import { useState } from "react";
import { Copy, Download, Check, FileText, Trash2 } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function OutputPreview() {
  const { getCombinedOutput, getSelectedTemplates, clearAll } = useStore();
  const [copied, setCopied] = useState(false);

  const output = getCombinedOutput();
  const selected = getSelectedTemplates();
  const lineCount = output ? output.split("\n").length : 0;

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ".gitignore";
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderHighlighted = (text: string) => {
    return text.split("\n").map((line, i) => {
      let className = "text-zinc-300";
      if (line.startsWith("# =====")) {
        className = "text-emerald-400 font-semibold";
      } else if (line.startsWith("#")) {
        className = "text-zinc-500";
      } else if (line.startsWith("!")) {
        className = "text-amber-400";
      } else if (line.trim() === "") {
        className = "";
      } else {
        className = "text-rose-300";
      }

      return (
        <div key={i} className="flex">
          <span className="select-none w-10 text-right pr-3 text-zinc-600 text-xs leading-5 flex-shrink-0">
            {i + 1}
          </span>
          <span className={`${className} leading-5`}>{line || "\u00A0"}</span>
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-zinc-400" />
          <h2 className="text-sm font-medium text-zinc-300">.gitignore</h2>
          {selected.length > 0 && (
            <span className="text-xs text-zinc-500">
              {selected.length} template{selected.length !== 1 ? "s" : ""} · {lineCount} lines
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {selected.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-800 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 border border-zinc-700 hover:border-red-500/30 transition"
            >
              <Trash2 className="h-3 w-3" />
              Clear
            </button>
          )}
          <button
            onClick={handleCopy}
            disabled={!output}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700 transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleDownload}
            disabled={!output}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Download className="h-3 w-3" />
            Download
          </button>
        </div>
      </div>

      {/* Preview */}
      <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg overflow-auto font-mono text-xs min-h-[300px]">
        {output ? (
          <div className="p-4">{renderHighlighted(output)}</div>
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
            <div className="text-center">
              <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Select templates to generate your .gitignore</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
