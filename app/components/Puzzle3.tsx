"use client";

import { useState } from "react";
import { HintButton } from "./HintButton";

type ViolationId = "img-alt" | "label" | "heading-skip" | "contrast";

const VIOLATIONS: Record<ViolationId, { label: string; letter: string; explainer: string }> = {
  "img-alt": {
    label: "Image missing alt text",
    letter: "O",
    explainer: "Screen readers cannot describe an image with no alt attribute.",
  },
  label: {
    label: "Form input with no associated label",
    letter: "P",
    explainer: "Inputs need <label> elements (or aria-label) for assistive tech.",
  },
  "heading-skip": {
    label: "Heading hierarchy skips levels",
    letter: "E",
    explainer: "Going from <h1> to <h4> breaks the document outline.",
  },
  contrast: {
    label: "Low color contrast on interactive element",
    letter: "N",
    explainer: "Light gray on white fails WCAG contrast requirements.",
  },
};

const ORDER: ViolationId[] = ["img-alt", "label", "heading-skip", "contrast"];
const PASSWORD = ORDER.map((id) => VIOLATIONS[id].letter).join(""); // "OPEN"

const HINTS = [
  "Four things on this page would fail an accessibility audit. Click directly on each problem element.",
  "Check: can a screen reader describe every image? Can every form field be identified? Is the heading order logical? Can users actually see every clickable element?",
  "The violations: (1) an image with no alt attribute, (2) a form input without a label, (3) a heading that jumps from level 1 to level 4, (4) a button with light-gray text on a white background.",
];

interface Props {
  onComplete: () => void;
  onHintUsed?: () => void;
}

export function Puzzle3({ onComplete, onHintUsed }: Props) {
  const [found, setFound] = useState<Set<ViolationId>>(new Set());
  const [missClickCount, setMissClickCount] = useState(0);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const allFound = found.size === ORDER.length;

  function flag(id: ViolationId) {
    if (found.has(id)) return;
    setFound((s) => new Set(s).add(id));
  }

  function handleMissclick(e: React.MouseEvent) {
    // Ignore clicks bubbling up from a real violation
    if ((e.target as HTMLElement).closest("[data-violation]")) return;
    setMissClickCount((c) => c + 1);
  }

  function submitPassword() {
    if (passwordInput.trim().toUpperCase() === PASSWORD) {
      onComplete();
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 600);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <div className="text-xs text-comment uppercase tracking-widest mb-2">// puzzle_03.html</div>
        <h2 className="text-2xl font-bold text-ink mb-2">The Accessibility Audit</h2>
        <p className="text-sm text-muted max-w-3xl">
          A page on this site has four accessibility violations. Click directly on each
          problem element. Each one reveals a letter of the password to the final build.
        </p>
      </header>

      <div className="grid md:grid-cols-[1fr_280px] gap-4">
        {/* The "rendered page" */}
        <div className="border border-border rounded overflow-hidden bg-white text-black" onClick={handleMissclick}>
          <div className="bg-surface2 px-3 py-2 text-[10px] uppercase tracking-widest text-muted border-b border-border flex items-center justify-between">
            <span>about.html (rendered)</span>
            <span className="text-comment">click violations to flag them</span>
          </div>
          <div className="p-6 space-y-4 font-sans">
            <h1 className="text-2xl font-bold border-b border-gray-300 pb-2">
              About the Project
            </h1>

            {/* Violation 3: heading skip h1 -> h4 */}
            <button
              type="button"
              data-violation="heading-skip"
              onClick={(e) => { e.stopPropagation(); flag("heading-skip"); }}
              className={`text-base font-bold text-left w-full hover:outline hover:outline-2 hover:outline-dashed hover:outline-red-500 cursor-pointer ${
                found.has("heading-skip") ? "outline outline-2 outline-red-500 bg-red-50" : ""
              }`}
            >
              Our Mission (an h4 element)
            </button>

            <p className="text-sm leading-relaxed">
              We&apos;re building tools that help everyone use the web. That means our own
              pages need to be accessible too — but this one isn&apos;t. Can you find why?
            </p>

            {/* Violation 1: img with no alt */}
            <button
              type="button"
              data-violation="img-alt"
              onClick={(e) => { e.stopPropagation(); flag("img-alt"); }}
              className={`block hover:outline hover:outline-2 hover:outline-dashed hover:outline-red-500 cursor-pointer ${
                found.has("img-alt") ? "outline outline-2 outline-red-500 bg-red-50" : ""
              }`}
              aria-label="Image element"
            >
              <div className="w-40 h-24 bg-gray-200 border border-gray-400 flex items-center justify-center text-xs text-gray-500">
                [ image: office photo ]
              </div>
              <code className="text-[10px] text-gray-500 block mt-1">
                &lt;img src=&quot;office.jpg&quot;&gt;
              </code>
            </button>

            {/* Violation 2: input with no label */}
            <div className="space-y-2">
              <p className="text-sm">Subscribe to our newsletter:</p>
              <button
                type="button"
                data-violation="label"
                onClick={(e) => { e.stopPropagation(); flag("label"); }}
                className={`w-full text-left p-2 hover:outline hover:outline-2 hover:outline-dashed hover:outline-red-500 cursor-pointer ${
                  found.has("label") ? "outline outline-2 outline-red-500 bg-red-50" : ""
                }`}
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="border border-gray-400 px-3 py-1.5 rounded w-64 text-sm pointer-events-none"
                  readOnly
                />
                <code className="text-[10px] text-gray-500 block mt-1">
                  &lt;input type=&quot;email&quot;&gt; (no &lt;label&gt;)
                </code>
              </button>
            </div>

            {/* Violation 4: low contrast button */}
            <button
              type="button"
              data-violation="contrast"
              onClick={(e) => { e.stopPropagation(); flag("contrast"); }}
              className={`text-gray-300 bg-white border border-gray-200 px-4 py-2 rounded text-sm hover:outline hover:outline-2 hover:outline-dashed hover:outline-red-500 cursor-pointer ${
                found.has("contrast") ? "outline outline-2 outline-red-500 bg-red-50" : ""
              }`}
            >
              Click here to learn more
            </button>
          </div>
        </div>

        {/* Audit panel */}
        <div className="border border-border rounded bg-surface2/50 p-4 space-y-3 self-start">
          <div className="text-[10px] uppercase tracking-widest text-muted">audit.checklist</div>

          {ORDER.map((id) => {
            const v = VIOLATIONS[id];
            const isFound = found.has(id);
            return (
              <div
                key={id}
                className={`text-xs space-y-1 border-l-2 pl-3 py-1 ${
                  isFound ? "border-ok" : "border-border"
                }`}
              >
                <div className={`flex items-center gap-2 ${isFound ? "text-ok" : "text-muted"}`}>
                  <span>{isFound ? "✓" : "·"}</span>
                  <span>{v.label}</span>
                </div>
                {isFound && (
                  <>
                    <div className="text-comment text-[10px]">{v.explainer}</div>
                    <div className="text-2xl font-bold text-accent glow-accent animate-fade-in">
                      {v.letter}
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {missClickCount > 0 && !allFound && (
            <div className="text-[10px] text-comment pt-2 border-t border-border">
              // {missClickCount} misclick{missClickCount === 1 ? "" : "s"} —
              try clicking directly on problem elements
            </div>
          )}
        </div>
      </div>

      {allFound && (
        <div className="animate-fade-up border border-ok/60 bg-ok/5 rounded p-5 space-y-3">
          <div className="text-xs text-ok uppercase tracking-widest glow-ok">
            ✓ audit complete — assemble the password
          </div>
          <div className="text-sm text-muted">
            Type the letters you collected (in the order they appear above):
          </div>
          <div className="flex gap-2">
            <input
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && submitPassword()}
              placeholder="password..."
              className={`flex-1 px-4 py-2 bg-bg border rounded text-ink font-mono tracking-widest text-lg ${
                passwordError ? "border-danger animate-shake" : "border-border focus:border-accent"
              } focus:outline-none`}
              maxLength={4}
            />
            <button
              onClick={submitPassword}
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
