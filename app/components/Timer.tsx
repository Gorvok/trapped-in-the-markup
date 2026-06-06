"use client";

import { useEffect, useState } from "react";

export function Timer({ startSeconds = 1800 }: { startSeconds?: number }) {
  const [seconds, setSeconds] = useState(startSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = Math.floor(seconds / 60).toString().padStart(2, "0");
  const ss = (seconds % 60).toString().padStart(2, "0");
  const pct = Math.max(0, (seconds / startSeconds) * 100);
  const critical = seconds < 300;

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="text-[10px] uppercase tracking-widest text-muted">
        SERVER CRASH IN
      </div>
      <div
        className={`text-2xl font-bold tabular-nums ${
          critical ? "text-danger glow-danger animate-flicker" : "text-accent glow-accent"
        }`}
      >
        {mm}:{ss}
      </div>
      <div className="w-32 h-1 bg-surface2 rounded overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ${
            critical ? "bg-danger" : "bg-accent"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
