# Trapped in the Markup

An educational escape room teaching HTML fundamentals. Built as a single-page Next.js 14 (App Router) application. Companion to the design document (`escape-room-design.docx`).

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Deploy to Vercel (one command)

```bash
npx vercel --prod
```

Or push to GitHub and click **Import Project** at <https://vercel.com/new>. Zero config needed — Vercel auto-detects Next.js.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS (custom theme; no UI library)
- JetBrains Mono via `next/font/google`
- Zero runtime dependencies beyond React/Next

## Structure

```
app/
  layout.tsx          // root layout, font loading
  page.tsx            // state machine + intro + win screen
  globals.css         // scanlines, glitch effects, scrollbar
  components/
    BrowserChrome.tsx // browser-window framing
    Timer.tsx         // cosmetic countdown (does not fail player)
    HintButton.tsx    // 3-tier escalating hints
    Puzzle1.tsx       // Tag Sorter      (Bloom: Remember)
    Puzzle2.tsx       // Broken Structure (Bloom: Apply)
    Puzzle3.tsx       // A11y Audit       (Bloom: Analyze)
    Puzzle4.tsx       // Final Build      (Bloom: Create)
    WinScreen.tsx     // celebratory summary + Bloom recap
```

## How the puzzles map to the design doc

| Puzzle | Bloom level | Skill demonstrated                          | Solution gate                 |
| ------ | ----------- | ------------------------------------------- | ----------------------------- |
| 1      | Remember    | Match 7 HTML tags to their purposes         | Enter code **847**            |
| 2      | Apply       | Fix unclosed `<h1>` and `<p>` inside `<img>` | Validator passes 3/3          |
| 3      | Analyze     | Click 4 accessibility violations            | Enter password **OPEN**       |
| 4      | Create      | Build a valid, semantic page from scratch   | Validator passes 5/5          |

## Instructional design notes

- **Feedback is diegetic.** Each puzzle's preview/render shows wrong answers as visibly broken UI, not as error toasts. The medium is the consequence.
- **Hints escalate** (conceptual → narrowed → specific) and are tracked, so an instructor could export hint usage as a formative-assessment signal.
- **No fail state.** The countdown timer is cosmetic; the focus is mastery, not pressure.
- **Bloom's progression is explicit.** Each puzzle is labeled in code with the cognitive level it targets, and the win screen surfaces it to the player.

## Customization quick-wins

- Change the door code in `Puzzle1.tsx` (search `"847"`)
- Change the audit password in `Puzzle3.tsx` (re-order the `ORDER` array; password recomputes)
- Add a fifth puzzle: drop in `Puzzle5.tsx`, add stage `5` to `page.tsx`, extend `STAGE_URLS`
- Swap the font in `layout.tsx` if you want a different vibe

## License

Yours. Submit it, fork it, ship it.
