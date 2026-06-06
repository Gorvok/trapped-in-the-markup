"use client";

interface Props {
  elapsedSeconds: number;
  hintCount: number;
  onReset: () => void;
}

export function WinScreen({ elapsedSeconds, hintCount, onReset }: Props) {
  const mm = Math.floor(elapsedSeconds / 60);
  const ss = (elapsedSeconds % 60).toString().padStart(2, "0");

  return (
    <div className="assemble space-y-8 py-10 text-center max-w-2xl mx-auto">
      <div>
        <div className="text-xs text-ok uppercase tracking-[0.3em] mb-3 glow-ok animate-fade-in">
          // server stable — page rebuilt
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-ink mb-4">
          You <span className="text-ok glow-ok">escaped</span>.
        </h1>
        <p className="text-muted max-w-lg mx-auto">
          The HTML rebuilt itself around you. The door is open. You walk out knowing
          something you didn&apos;t know an hour ago.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 border border-border rounded p-5 bg-surface2/40 text-left">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-muted">time</div>
          <div className="text-xl font-bold text-accent">{mm}:{ss}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-muted">hints used</div>
          <div className="text-xl font-bold text-accent">{hintCount}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-muted">puzzles</div>
          <div className="text-xl font-bold text-accent">4 / 4</div>
        </div>
      </div>

      <div className="text-left border border-border rounded p-5 bg-surface2/40 space-y-3">
        <div className="text-[10px] uppercase tracking-widest text-muted mb-2">
          // what you can now do
        </div>
        <SkillLine bloom="Remember" desc="Identify common HTML elements and their purpose" />
        <SkillLine bloom="Apply" desc="Fix invalid structure and properly nest elements" />
        <SkillLine bloom="Analyze" desc="Audit a webpage for accessibility violations" />
        <SkillLine bloom="Create" desc="Build a valid, semantic, accessible webpage from scratch" />
      </div>

      <button
        onClick={onReset}
        className="px-6 py-3 bg-surface2 border border-border text-ink hover:border-accent rounded transition-colors"
      >
        play again →
      </button>
    </div>
  );
}

function SkillLine({ bloom, desc }: { bloom: string; desc: string }) {
  return (
    <div className="flex gap-3 items-start text-sm">
      <span className="text-ok glow-ok mt-0.5">✓</span>
      <div>
        <span className="text-accent text-xs uppercase tracking-widest mr-2">[{bloom}]</span>
        <span className="text-ink">{desc}</span>
      </div>
    </div>
  );
}
