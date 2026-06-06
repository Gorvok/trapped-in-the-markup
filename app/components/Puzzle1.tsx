"use client";

import { useMemo, useState } from "react";
import { HintButton } from "./HintButton";

const PAIRS = [
  { tag: "<img>", purpose: "Displays an image on the page" },
  { tag: "<a>", purpose: "Creates a clickable hyperlink" },
  { tag: "<h1>", purpose: "The main page heading (top of hierarchy)" },
  { tag: "<p>", purpose: "A paragraph of body text" },
  { tag: "<ul>", purpose: "An unordered (bulleted) list" },
  { tag: "<button>", purpose: "A clickable button users can press" },
  { tag: "<nav>", purpose: "A section of navigation links" },
];

const HINTS = [
  "Each tag has a single, specific job. Think about what you'd actually see on a webpage when each one is used.",
  "Start with the obvious ones — which tag's NAME is the same as what it does?",
  "<h1> stands for 'heading level 1.' <nav> is short for 'navigation.' <p> is for paragraph. The rest follow the same pattern.",
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Props {
  onComplete: () => void;
  onHintUsed?: () => void;
}

export function Puzzle1({ onComplete, onHintUsed }: Props) {
  const shuffledTags = useMemo(() => shuffle(PAIRS.map((p) => p.tag)), []);
  const shuffledPurposes = useMemo(() => shuffle(PAIRS.map((p) => p.purpose)), []);

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);

  const allMatched = Object.keys(matched).length === PAIRS.length;

  function isCorrect(tag: string, purpose: string) {
    return PAIRS.find((p) => p.tag === tag)?.purpose === purpose;
  }

  function handleTagClick(tag: string) {
    if (matched[tag]) return;
    setSelectedTag((s) => (s === tag ? null : tag));
  }

  function handlePurposeClick(purpose: string) {
    if (!selectedTag) return;
    if (Object.values(matched).includes(purpose)) return;

    if (isCorrect(selectedTag, purpose)) {
      setMatched((m) => ({ ...m, [selectedTag!]: purpose }));
      setSelectedTag(null);
    } else {
      setWrongFlash(selectedTag);
      setTimeout(() => {
        setWrongFlash(null);
        setSelectedTag(null);
      }, 450);
    }
  }

  function submitCode() {
    if (codeInput.trim() === "847") {
      onComplete();
    } else {
      setCodeError(true);
      setTimeout(() => setCodeError(false), 600);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <div className="text-xs text-comment uppercase tracking-widest mb-2">// puzzle_01.html</div>
        <h2 className="text-2xl font-bold text-ink mb-2">The Tag Sorter</h2>
        <p className="text-sm text-muted max-w-3xl">
          The tags on your page have been scattered. Match each one to its purpose.
          When the manifest is complete, the first door code will reveal itself.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Tags column */}
        <div className="space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-muted">tags.html</div>
          {shuffledTags.map((tag) => {
            const isSelected = selectedTag === tag;
            const isMatched = !!matched[tag];
            const isWrong = wrongFlash === tag;
            return (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                disabled={isMatched}
                className={`w-full text-left px-4 py-3 rounded border transition-all ${
                  isMatched
                    ? "border-ok/60 bg-ok/10 text-ok cursor-default"
                    : isSelected
                      ? "border-accent bg-accent/10 text-accent glow-accent"
                      : isWrong
                        ? "border-danger bg-danger/15 text-danger animate-shake"
                        : "border-border bg-surface2 text-tag hover:border-accent/40 hover:bg-surface2/70"
                }`}
              >
                <span className="font-bold">{tag}</span>
                {isMatched && (
                  <span className="ml-3 text-xs text-comment">// matched</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Purposes column */}
        <div className="space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-muted">purposes.txt</div>
          {shuffledPurposes.map((purpose) => {
            const matchedTag = Object.entries(matched).find(([_, p]) => p === purpose);
            const isMatched = !!matchedTag;
            return (
              <button
                key={purpose}
                onClick={() => handlePurposeClick(purpose)}
                disabled={isMatched || !selectedTag}
                className={`w-full text-left px-4 py-3 rounded border text-sm transition-all ${
                  isMatched
                    ? "border-ok/60 bg-ok/10 text-ok cursor-default"
                    : selectedTag
                      ? "border-border bg-surface2 text-ink hover:border-accent/60 hover:bg-accent/5 cursor-pointer"
                      : "border-border/40 bg-surface2/50 text-muted cursor-not-allowed"
                }`}
              >
                {purpose}
                {isMatched && (
                  <span className="block text-xs text-comment mt-1">
                    // → {matchedTag![0]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Progress */}
      <div className="text-xs text-comment">
        <span className="text-accent">{Object.keys(matched).length}</span>
        <span className="text-muted"> / {PAIRS.length} matched</span>
      </div>

      {/* Code reveal */}
      {allMatched && (
        <div className="animate-fade-up border border-ok/60 bg-ok/5 rounded p-5 space-y-3">
          <div className="text-xs text-ok uppercase tracking-widest glow-ok">
            ✓ manifest complete — door_code revealed
          </div>
          <div className="text-4xl font-bold text-ok glow-ok tracking-widest">847</div>
          <div className="flex gap-2 pt-2">
            <input
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitCode()}
              placeholder="enter code..."
              className={`flex-1 px-4 py-2 bg-bg border rounded text-ink font-mono ${
                codeError ? "border-danger animate-shake" : "border-border focus:border-accent"
              } focus:outline-none`}
              maxLength={6}
            />
            <button
              onClick={submitCode}
              className="px-5 py-2 bg-accent text-bg font-bold rounded hover:bg-accent/90 transition-colors"
            >
              UNLOCK →
            </button>
          </div>
        </div>
      )}

      <HintButton hints={HINTS} onHintUsed={onHintUsed} />
    </div>
  );
}
