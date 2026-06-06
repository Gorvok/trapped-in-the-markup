"use client";

import { useEffect, useRef, useState } from "react";
import { HintButton } from "./HintButton";

const BROKEN_CODE = `<h1>The Door Code is Hidden
<p>This page is broken. Fix the HTML so the code below renders correctly.</p>
<img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230d1117' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='11' width='16' height='10' rx='1.5'/><path d='M8 11V7a4 4 0 0 1 8 0v4'/></svg>" alt="locked door">
  <p style="font-size: 36px; color: #d29922;">Code: 5K9</p>
</img>
<p>When the HTML is valid, the code will be visible in the preview.</p>`;

const HINTS = [
  "Read the broken code carefully. There are two problems: a tag that never closes, and a tag nested inside another tag where it doesn't belong.",
  "The <h1> tag opens but never closes. Without a </h1>, the browser keeps treating everything below it as part of the heading.",
  "The <img> tag is a 'void' element — it has no closing tag and cannot contain other elements. Take the <p> tag out from inside <img> and remove the </img>.",
];

interface Props {
  onComplete: () => void;
  onHintUsed?: () => void;
}

export function Puzzle2({ onComplete, onHintUsed }: Props) {
  const [code, setCode] = useState(BROKEN_CODE);
  const [checks, setChecks] = useState({ h1Closed: false, noPInImg: false, hasCode: false });
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Update iframe preview whenever code changes
  useEffect(() => {
    if (!iframeRef.current) return;
    const html = `<!DOCTYPE html><html><head><style>
      body{font-family:ui-monospace,monospace;padding:20px;background:#fff;color:#111;}
      h1{font-size:24px;margin:0 0 12px;color:#0d1117;border-bottom:2px solid #d29922;padding-bottom:8px;}
      p{margin:8px 0;line-height:1.5;}
      img{display:inline-block;width:48px;height:48px;background:#eee;border:1px dashed #999;}
    </style></head><body>${code}</body></html>`;
    iframeRef.current.srcdoc = html;
  }, [code]);

  // Static analysis of the user's source code
  useEffect(() => {
    const src = code.toLowerCase();

    // 1. <h1> has a matching </h1>
    const h1Closed = /<h1[^>]*>[\s\S]*?<\/h1>/i.test(code);

    // 2. No <p> appears inside <img>...</img>, AND no orphan </img>
    const pInImg = /<img[^>]*>[\s\S]*?<p[\s>][\s\S]*?<\/img>/i.test(code);
    const hasOrphanImgClose = /<\/img>/i.test(code);
    const noPInImg = !pInImg && !hasOrphanImgClose;

    // 3. Code marker still present in source (player didn't delete it)
    const hasCode = src.includes("5k9");

    setChecks({ h1Closed, noPInImg, hasCode });
  }, [code]);

  const allValid = checks.h1Closed && checks.noPInImg && checks.hasCode;

  return (
    <div className="space-y-6">
      <header>
        <div className="text-xs text-comment uppercase tracking-widest mb-2">// puzzle_02.html</div>
        <h2 className="text-2xl font-bold text-ink mb-2">The Broken Structure</h2>
        <p className="text-sm text-muted max-w-3xl">
          The next door code is buried in this page, but the HTML is malformed.
          Edit the source until the preview renders cleanly and the code becomes visible.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Editor */}
        <div className="border border-border rounded overflow-hidden">
          <div className="bg-surface2 px-3 py-2 text-[10px] uppercase tracking-widest text-muted border-b border-border flex items-center justify-between">
            <span>source.html</span>
            <button
              onClick={() => setCode(BROKEN_CODE)}
              className="text-comment hover:text-accent transition-colors"
            >
              ↺ reset
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="code-editor w-full h-80 p-4 bg-bg text-ink outline-none border-0"
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className="border border-border rounded overflow-hidden">
          <div className="bg-surface2 px-3 py-2 text-[10px] uppercase tracking-widest text-muted border-b border-border">
            preview.html (live)
          </div>
          <iframe
            ref={iframeRef}
            sandbox=""
            title="Live preview"
            className="preview-frame w-full h-80 border-0"
          />
        </div>
      </div>

      {/* Validator */}
      <div className="border border-border rounded p-4 bg-surface2/50 space-y-2 text-xs">
        <div className="text-[10px] uppercase tracking-widest text-muted mb-2">validator.log</div>
        <CheckLine ok={checks.h1Closed} label="<h1> element is properly closed" />
        <CheckLine ok={checks.noPInImg} label="<img> contains no invalid children" />
        <CheckLine ok={checks.hasCode} label="Door code marker still present in markup" />
      </div>

      {allValid && (
        <div className="animate-fade-up border border-ok/60 bg-ok/5 rounded p-5">
          <div className="text-xs text-ok uppercase tracking-widest glow-ok mb-3">
            ✓ structure valid — proceeding to next sector
          </div>
          <button
            onClick={onComplete}
            className="px-5 py-2 bg-accent text-bg font-bold rounded hover:bg-accent/90 transition-colors"
          >
            CONTINUE →
          </button>
        </div>
      )}

      <HintButton hints={HINTS} onHintUsed={onHintUsed} />
    </div>
  );
}

function CheckLine({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div className={`flex items-center gap-2 ${ok ? "text-ok" : "text-muted"}`}>
      <span className={`w-4 inline-block ${ok ? "glow-ok" : ""}`}>{ok ? "✓" : "·"}</span>
      <span>{label}</span>
    </div>
  );
}
