"use client";

import { useEffect, useRef, useState } from "react";
import { HintButton } from "./HintButton";

const SCAFFOLD = `<!-- BUILD A WEBPAGE TO ESCAPE -->
<!-- Required:
     • a heading (<h1>)
     • a paragraph (<p>)
     • an image with alt text
     • a link with href
-->

`;

const HINTS = [
  "You've seen all of these before — just put them together. Start with a single <h1> for the title, then a <p> below it.",
  "Image syntax: <img src=\"anything.jpg\" alt=\"description\">. The alt text must not be empty. Link syntax: <a href=\"https://...\">link text</a>.",
  "Try this scaffold: <h1>Title</h1><p>Some text.</p><img src=\"x.jpg\" alt=\"a photo\"><a href=\"/home\">Home</a>",
];

interface Check {
  id: string;
  label: string;
  passed: boolean;
}

interface Props {
  onComplete: () => void;
  onHintUsed?: () => void;
}

export function Puzzle4({ onComplete, onHintUsed }: Props) {
  const [code, setCode] = useState(SCAFFOLD);
  const [checks, setChecks] = useState<Check[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Live preview
  useEffect(() => {
    if (!iframeRef.current) return;
    const html = `<!DOCTYPE html><html><head><style>
      body{font-family:ui-sans-serif,system-ui,sans-serif;padding:24px;background:#fff;color:#111;line-height:1.5;}
      h1{font-size:28px;margin:0 0 16px;color:#0d1117;}
      p{margin:12px 0;}
      img{display:block;max-width:200px;height:auto;background:#eee;border:1px dashed #999;padding:8px;border-radius:4px;}
      a{color:#0969da;text-decoration:underline;}
    </style></head><body>${code}</body></html>`;
    iframeRef.current.srcdoc = html;
  }, [code]);

  // Validate
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(code, "text/html");

    const h1 = doc.querySelector("h1");
    const p = doc.querySelector("p");
    const img = doc.querySelector("img");
    const a = doc.querySelector("a");

    const h1Valid = !!h1 && (h1.textContent?.trim().length ?? 0) > 0;
    const pValid = !!p && (p.textContent?.trim().length ?? 0) > 0;
    const imgValid = !!img && !!img.getAttribute("alt") && img.getAttribute("alt")!.trim().length > 0;
    const aValid = !!a && !!a.getAttribute("href") && a.getAttribute("href")!.trim().length > 0;

    // Bonus a11y check: no unclosed tags creating an empty document
    const wellFormed = doc.body.children.length > 0;

    setChecks([
      { id: "h1", label: "<h1> heading with text", passed: h1Valid },
      { id: "p", label: "<p> paragraph with text", passed: pValid },
      { id: "img", label: "<img> with non-empty alt attribute", passed: imgValid },
      { id: "a", label: "<a> with non-empty href attribute", passed: aValid },
      { id: "wellformed", label: "Document is well-formed", passed: wellFormed },
    ]);
  }, [code]);

  const allPass = checks.length > 0 && checks.every((c) => c.passed);

  return (
    <div className="space-y-6">
      <header>
        <div className="text-xs text-comment uppercase tracking-widest mb-2">// puzzle_04.html [final]</div>
        <h2 className="text-2xl font-bold text-ink mb-2">The Final Build</h2>
        <p className="text-sm text-muted max-w-3xl">
          Last sector. Build a complete, valid webpage from scratch. When all five
          checks pass, the page rebuilds around you — and the door appears.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Editor */}
        <div className="border border-border rounded overflow-hidden">
          <div className="bg-surface2 px-3 py-2 text-[10px] uppercase tracking-widest text-muted border-b border-border flex items-center justify-between">
            <span>index.html</span>
            <button
              onClick={() => setCode(SCAFFOLD)}
              className="text-comment hover:text-accent transition-colors"
            >
              ↺ reset
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="code-editor w-full h-96 p-4 bg-bg text-ink outline-none border-0"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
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
            className="preview-frame w-full h-96 border-0"
          />
        </div>
      </div>

      {/* Validator */}
      <div className="border border-border rounded p-4 bg-surface2/50 space-y-2">
        <div className="text-[10px] uppercase tracking-widest text-muted mb-2">validator.log</div>
        {checks.map((c) => (
          <div
            key={c.id}
            className={`flex items-center gap-2 text-xs ${c.passed ? "text-ok" : "text-muted"}`}
          >
            <span className={`w-4 inline-block ${c.passed ? "glow-ok" : ""}`}>
              {c.passed ? "✓" : "·"}
            </span>
            <span>{c.label}</span>
          </div>
        ))}
        <div className="pt-2 mt-2 border-t border-border text-[10px] text-comment">
          {checks.filter((c) => c.passed).length} / {checks.length} checks passing
        </div>
      </div>

      {allPass && (
        <div className="animate-fade-up border border-ok/60 bg-ok/5 rounded p-5 space-y-3">
          <div className="text-sm text-ok glow-ok uppercase tracking-widest">
            ✓✓✓ all checks pass — page rebuilding...
          </div>
          <button
            onClick={onComplete}
            className="px-6 py-3 bg-ok text-bg font-bold rounded hover:bg-ok/90 transition-colors text-base"
          >
            ESCAPE →
          </button>
        </div>
      )}

      <HintButton hints={HINTS} onHintUsed={onHintUsed} />
    </div>
  );
}
