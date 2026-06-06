"use client";

import { useEffect, useState } from "react";
import { BrowserChrome } from "./components/BrowserChrome";
import { Timer } from "./components/Timer";
import { Puzzle1 } from "./components/Puzzle1";
import { Puzzle2 } from "./components/Puzzle2";
import { Puzzle3 } from "./components/Puzzle3";
import { Puzzle4 } from "./components/Puzzle4";
import { WinScreen } from "./components/WinScreen";

type Stage = "intro" | 1 | 2 | 3 | 4 | "win";

const STAGE_URLS: Record<Exclude<Stage, "intro" | "win">, string> = {
  1: "file:///broken-page/01-tags.html",
  2: "file:///broken-page/02-structure.html",
  3: "file:///broken-page/03-audit.html",
  4: "file:///broken-page/04-rebuild.html",
};

export default function Page() {
  const [stage, setStage] = useState<Stage>("intro");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [hintCount, setHintCount] = useState(0);
  const [log, setLog] = useState<string[]>([
    "[boot] page integrity check failed.",
    "[boot] unclosed tags detected.",
    "[boot] entering recovery mode...",
  ]);

  function pushLog(line: string) {
    setLog((l) => [...l.slice(-6), line]);
  }

  function incrementHint() {
    setHintCount((c) => c + 1);
  }

  function start() {
    setStartedAt(Date.now());
    setStage(1);
    pushLog("[stage_01] tag manifest scattered. begin recovery.");
  }

  function advance() {
    setStage((s) => {
      if (s === 1) { pushLog("[stage_01] ✓ resolved. → stage_02"); return 2; }
      if (s === 2) { pushLog("[stage_02] ✓ resolved. → stage_03"); return 3; }
      if (s === 3) { pushLog("[stage_03] ✓ resolved. → stage_04"); return 4; }
      if (s === 4) {
        pushLog("[stage_04] ✓ resolved. server stable.");
        setFinishedAt(Date.now());
        return "win";
      }
      return s;
    });
  }

  function reset() {
    setStage("intro");
    setStartedAt(null);
    setFinishedAt(null);
    setHintCount(0);
    setLog([
      "[boot] page integrity check failed.",
      "[boot] unclosed tags detected.",
      "[boot] entering recovery mode...",
    ]);
  }

  const elapsed = startedAt && finishedAt ? Math.floor((finishedAt - startedAt) / 1000) : 0;
  const currentUrl =
    stage === "intro" ? "file:///broken-page/index.html" :
    stage === "win" ? "file:///broken-page/rebuilt.html" :
    STAGE_URLS[stage];

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto">
      {/* Top bar */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-muted mb-1">
            educational escape room
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-ink">
            <span className="glitch-text" data-text="Trapped in the Markup">
              Trapped in the Markup
            </span>
          </h1>
        </div>
        {stage !== "intro" && stage !== "win" && <Timer key={String(startedAt)} startSeconds={1800} />}
      </div>

      {/* Progress dots */}
      {stage !== "intro" && stage !== "win" && (
        <div className="flex items-center gap-2 mb-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className={`h-1 flex-1 rounded transition-colors ${
                typeof stage === "number" && stage > n
                  ? "bg-ok"
                  : stage === n
                    ? "bg-accent animate-pulse"
                    : "bg-border"
              }`}
            />
          ))}
        </div>
      )}

      <BrowserChrome
        url={currentUrl}
        status={stage === "win" ? "ok" : stage === "intro" ? "loading" : "error"}
      >
        <div className="p-6 md:p-8">
          {stage === "intro" && <Intro onStart={start} />}
          {stage === 1 && <Puzzle1 onComplete={advance} onHintUsed={incrementHint} />}
          {stage === 2 && <Puzzle2 onComplete={advance} onHintUsed={incrementHint} />}
          {stage === 3 && <Puzzle3 onComplete={advance} onHintUsed={incrementHint} />}
          {stage === 4 && <Puzzle4 onComplete={advance} onHintUsed={incrementHint} />}
          {stage === "win" && <WinScreen elapsedSeconds={elapsed} hintCount={hintCount} onReset={reset} />}
        </div>
      </BrowserChrome>

      {/* Console log */}
      <ConsoleLog lines={log} />
    </main>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="space-y-6 py-8 max-w-2xl">
      <div className="text-[10px] uppercase tracking-[0.25em] text-danger glow-danger animate-flicker">
        // critical error · session 0xDEADBEEF
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight">
        You fell asleep at your desk.<br />
        <span className="text-accent">You woke up inside the page.</span>
      </h2>

      <div className="space-y-3 text-muted text-sm leading-relaxed">
        <p>
          Your team was shipping a launch at 3 AM. You ran one last build, closed your eyes
          for a second, and now you&apos;re here — trapped inside your own malformed HTML.
        </p>
        <p>
          Tags are unclosed. Elements are nested where they shouldn&apos;t be. Accessibility
          is failing. The server is set to crash and purge the page at sunrise. Including you.
        </p>
        <p className="text-ink">
          Four puzzles. Four sectors. Rebuild the page, escape the browser.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 text-xs">
        {[
          { n: "01", label: "tag sorter", verb: "identify" },
          { n: "02", label: "broken structure", verb: "fix" },
          { n: "03", label: "a11y audit", verb: "analyze" },
          { n: "04", label: "final build", verb: "construct" },
        ].map((s) => (
          <div key={s.n} className="border border-border rounded p-3 bg-surface2/40">
            <div className="text-accent font-bold">{s.n}</div>
            <div className="text-ink text-sm">{s.label}</div>
            <div className="text-comment text-[10px] uppercase tracking-widest">{s.verb}</div>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        className="px-6 py-3 bg-accent text-bg font-bold rounded hover:bg-accent/90 transition-colors mt-4"
      >
        BEGIN RECOVERY →
      </button>
    </div>
  );
}

function ConsoleLog({ lines }: { lines: string[] }) {
  return (
    <div className="mt-6 border border-border rounded p-4 bg-surface2/40 font-mono text-xs">
      <div className="text-[10px] uppercase tracking-widest text-muted mb-2 flex items-center justify-between">
        <span>console.log</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-ok animate-pulse" />
          live
        </span>
      </div>
      <div className="space-y-1">
        {lines.map((line, i) => (
          <div key={i} className="text-comment animate-fade-in">
            <span className="text-accent/60 mr-2">›</span>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
