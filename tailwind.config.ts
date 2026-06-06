import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0d1117",
        surface: "#161b22",
        surface2: "#1c2128",
        border: "#30363d",
        muted: "#7d8590",
        ink: "#e6edf3",
        accent: "#d29922",
        danger: "#ff6b6b",
        ok: "#3fb950",
        tag: "#79c0ff",
        attr: "#7ee787",
        str: "#a5d6ff",
        comment: "#8b949e",
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
        display: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      animation: {
        blink: "blink 1s step-end infinite",
        glitch: "glitch 3s infinite",
        shake: "shake 0.4s ease-in-out",
        flicker: "flicker 4s infinite",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
        glitch: {
          "0%, 90%, 100%": { transform: "translate(0)" },
          "92%": { transform: "translate(-2px, 1px)" },
          "94%": { transform: "translate(2px, -1px)" },
          "96%": { transform: "translate(-1px, -1px)" },
          "98%": { transform: "translate(1px, 1px)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-6px)" },
          "75%": { transform: "translateX(6px)" },
        },
        flicker: {
          "0%, 95%, 100%": { opacity: "1" },
          "97%": { opacity: "0.6" },
        },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
