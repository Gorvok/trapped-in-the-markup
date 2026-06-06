"use client";

import { useEffect, useState } from "react";

interface Props {
  url: string;
  status?: "ok" | "error" | "loading";
  children: React.ReactNode;
}

export function BrowserChrome({ url, status = "error", children }: Props) {
  const [glitchedUrl, setGlitchedUrl] = useState(url);

  // Occasional URL glitch for atmosphere
  useEffect(() => {
    setGlitchedUrl(url);
    const id = setInterval(() => {
      if (Math.random() > 0.85) {
        const glitched = url
          .split("")
          .map((c) => (Math.random() > 0.9 ? String.fromCharCode(33 + Math.floor(Math.random() * 90)) : c))
          .join("");
        setGlitchedUrl(glitched);
        setTimeout(() => setGlitchedUrl(url), 90);
      }
    }, 1800);
    return () => clearInterval(id);
  }, [url]);

  const statusColor =
    status === "ok" ? "bg-ok" : status === "loading" ? "bg-accent" : "bg-danger";

  return (
    <div className="border border-border rounded-lg overflow-hidden shadow-2xl bg-surface">
      {/* Title bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-surface2 border-b border-border">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-danger/80" />
          <span className="w-3 h-3 rounded-full bg-accent/80" />
          <span className="w-3 h-3 rounded-full bg-ok/80" />
        </div>
        <div className="flex-1 flex items-center gap-2 px-3 py-1 bg-bg rounded text-xs text-muted border border-border/60">
          <span className={`w-1.5 h-1.5 rounded-full ${statusColor} animate-pulse`} />
          <span className="font-mono truncate">{glitchedUrl}</span>
          <span className="w-1.5 h-3 bg-ink/60 ml-auto animate-blink" />
        </div>
        <div className="text-[10px] text-muted/60 hidden sm:block">SESSION ID: 0xDEADBEEF</div>
      </div>

      {/* Content */}
      <div className="bg-bg">{children}</div>
    </div>
  );
}
