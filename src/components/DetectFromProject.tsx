"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { templates } from "@/data/templates";
import { FolderSearch, Sparkles, X, ChevronDown, ChevronUp } from "lucide-react";

// File/directory patterns mapped to template IDs
const DETECTION_RULES: { pattern: RegExp; templateIds: string[]; label: string }[] = [
  { pattern: /package\.json|node_modules|\.npmrc|yarn\.lock|pnpm-lock/i, templateIds: ["node"], label: "Node.js" },
  { pattern: /next\.config|\.next\b/i, templateIds: ["node", "nextjs"], label: "Next.js" },
  { pattern: /\.tsx?$|tsconfig/im, templateIds: ["node"], label: "TypeScript" },
  { pattern: /\.jsx?$|react/im, templateIds: ["node", "react"], label: "React" },
  { pattern: /requirements\.txt|\.py$|Pipfile|pyproject\.toml|__pycache__|\.venv/im, templateIds: ["python"], label: "Python" },
  { pattern: /\.ipynb$/im, templateIds: ["python"], label: "Jupyter" },
  { pattern: /go\.mod|go\.sum|\.go$/im, templateIds: ["go"], label: "Go" },
  { pattern: /Cargo\.toml|\.rs$/im, templateIds: ["rust"], label: "Rust" },
  { pattern: /pom\.xml|build\.gradle|\.java$|\.kt$/im, templateIds: ["java"], label: "Java/Kotlin" },
  { pattern: /Gemfile|\.rb$|Rakefile/im, templateIds: ["ruby"], label: "Ruby" },
  { pattern: /composer\.json|\.php$/im, templateIds: ["php"], label: "PHP" },
  { pattern: /CMakeLists|\.cpp$|\.hpp$|\.cc$|\.h$/im, templateIds: ["cpp"], label: "C/C++" },
  { pattern: /\.swift$|Package\.swift|\.xcodeproj|\.xcworkspace/im, templateIds: ["swift"], label: "Swift" },
  { pattern: /\.expo|app\.json|expo-env/im, templateIds: ["expo"], label: "Expo" },
  { pattern: /AndroidManifest|\.gradle|\.apk/im, templateIds: ["android"], label: "Android" },
  { pattern: /pubspec\.yaml|\.dart$/im, templateIds: ["flutter"], label: "Flutter" },
  { pattern: /\.vscode\b/i, templateIds: ["vscode"], label: "VS Code" },
  { pattern: /\.idea\b|\.iml$/im, templateIds: ["jetbrains"], label: "JetBrains" },
  { pattern: /\.vim|\.vimrc/im, templateIds: ["vim"], label: "Vim" },
  { pattern: /\.DS_Store|\.AppleDouble/i, templateIds: ["macos"], label: "macOS" },
  { pattern: /Thumbs\.db|desktop\.ini/i, templateIds: ["windows"], label: "Windows" },
];

interface DetectionMatch {
  templateId: string;
  label: string;
  matchedFiles: string[];
}

function detectTemplates(listing: string): DetectionMatch[] {
  const matches = new Map<string, DetectionMatch>();

  for (const rule of DETECTION_RULES) {
    const lines = listing.split("\n");
    const matchedFiles: string[] = [];

    for (const line of lines) {
      const trimmed = line.trim().replace(/^[│├└─\s|\\\/]+/, "").trim();
      if (!trimmed) continue;
      if (rule.pattern.test(trimmed)) {
        matchedFiles.push(trimmed);
      }
    }

    if (matchedFiles.length > 0) {
      for (const tid of rule.templateIds) {
        if (matches.has(tid)) {
          const existing = matches.get(tid)!;
          existing.matchedFiles = [...new Set([...existing.matchedFiles, ...matchedFiles])];
        } else {
          const template = templates.find((t) => t.id === tid);
          matches.set(tid, {
            templateId: tid,
            label: template?.name || rule.label,
            matchedFiles: [...matchedFiles],
          });
        }
      }
    }
  }

  return Array.from(matches.values());
}

export default function DetectFromProject() {
  const [isOpen, setIsOpen] = useState(false);
  const [listing, setListing] = useState("");
  const [results, setResults] = useState<DetectionMatch[]>([]);
  const [hasDetected, setHasDetected] = useState(false);
  const { selectMultiple, selectedIds } = useStore();

  const handleDetect = () => {
    if (!listing.trim()) return;
    const detected = detectTemplates(listing);
    setResults(detected);
    setHasDetected(true);
  };

  const handleApply = () => {
    const newIds = results.map((r) => r.templateId);
    const merged = [...new Set([...Array.from(selectedIds), ...newIds])];
    selectMultiple(merged);
    setIsOpen(false);
  };

  const handleApplyOne = (templateId: string) => {
    const merged = [...new Set([...Array.from(selectedIds), templateId])];
    selectMultiple(merged);
  };

  return (
    <div className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 hover:border-violet-500/50 text-violet-300 transition-all"
      >
        <div className="flex items-center gap-2">
          <FolderSearch className="w-4 h-4" />
          <span className="text-sm font-medium">Detect from Project</span>
        </div>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {isOpen && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 space-y-3">
          <p className="text-xs text-zinc-400">
            Paste your project&apos;s directory listing (e.g. output of <code className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-300">ls -R</code> or <code className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-300">tree</code>) and we&apos;ll suggest the right templates.
          </p>

          <textarea
            value={listing}
            onChange={(e) => {
              setListing(e.target.value);
              setHasDetected(false);
            }}
            placeholder={`src/\n  app/\n    page.tsx\n  components/\npackage.json\ntsconfig.json\nnext.config.js\n.vscode/\n  settings.json`}
            className="w-full h-40 p-3 font-mono text-xs bg-zinc-950 border border-zinc-700 rounded-lg text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
          />

          <button
            onClick={handleDetect}
            disabled={!listing.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Detect Templates
          </button>

          {hasDetected && (
            <div className="space-y-2 pt-2 border-t border-zinc-800">
              {results.length === 0 ? (
                <p className="text-sm text-zinc-500 py-2">
                  No templates detected. Try pasting more of your directory structure.
                </p>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-zinc-400">
                      Found <span className="text-violet-400 font-semibold">{results.length}</span> matching template{results.length !== 1 ? "s" : ""}
                    </p>
                    <button
                      onClick={handleApply}
                      className="text-xs px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition-colors"
                    >
                      Apply All
                    </button>
                  </div>

                  {results.map((match) => {
                    const alreadySelected = selectedIds.has(match.templateId);
                    return (
                      <div
                        key={match.templateId}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/50"
                      >
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium text-zinc-200">
                            {match.label}
                          </span>
                          <p className="text-xs text-zinc-500 truncate max-w-[280px]">
                            Matched: {match.matchedFiles.slice(0, 3).join(", ")}
                            {match.matchedFiles.length > 3 && ` +${match.matchedFiles.length - 3} more`}
                          </p>
                        </div>
                        {alreadySelected ? (
                          <span className="text-xs text-emerald-400 font-medium px-2">✓ Selected</span>
                        ) : (
                          <button
                            onClick={() => handleApplyOne(match.templateId)}
                            className="text-xs px-3 py-1 border border-zinc-600 hover:border-emerald-500 hover:text-emerald-400 text-zinc-300 rounded-lg transition-colors"
                          >
                            Add
                          </button>
                        )}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
