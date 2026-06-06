"use client";

import { useState } from "react";

interface Props {
  hints: string[]; // up to 3 hints, escalating
  onHintUsed?: () => void;
}

export function HintButton({ hints, onHintUsed }: Props) {
  const [shown, setShown] = useState(0);
  const remaining = hints.length - shown;

  function reveal() {
    if (shown >= hints.length) return;
    setShown(shown + 1);
    onHintUsed?.();
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={reveal}
        disabled={remaining === 0}
        className="self-start flex items-center gap-2 px-3 py-1.5 text-xs border border-border bg-surface2 hover:bg-surface2/70 hover:border-accent/60 transition-all rounded disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-accent">
          <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
        </svg>
        <span className="text-muted">stackoverflow.help</span>
        <span className="text-accent">[{remaining} hint{remaining === 1 ? "" : "s"} left]</span>
      </button>

      {shown > 0 && (
        <div className="space-y-2 max-w-2xl animate-fade-in">
          {hints.slice(0, shown).map((h, i) => (
            <div
              key={i}
              className="text-xs text-comment border-l-2 border-accent/60 pl-3 py-1 bg-surface2/50"
            >
              <span className="text-accent">// hint {i + 1}:</span> {h}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
