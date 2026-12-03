# Task 3 Report: Page Shell, Chrome, Chapters 01–03, and Lead Note Fixes

## Summary of Changes

- **Lead notes fixes (from Task 2 carry-over):**
  - **Reduced-motion hydration safety (`src/components/motion/RollLabel.tsx`, `src/components/motion/RevealText.tsx`, `src/components/motion/Magnetic.tsx`)**:
    - `RollLabel`: removed the `useReducedMotion()` early return so SSR and client always render identical DOM markup; reduced motion is handled purely via the existing `motion-reduce:transform-none motion-reduce:transition-none` and `motion-reduce:hidden` classes.
    - `RevealText`: kept `initial` and rendered markup identical between SSR and first client render, relying on `motion-reduce:transform-none!` plus runtime `transition` branching under `useReducedMotion()`. Also moved visibility detection to `useInView` on the outer heading/paragraph element (fixing a bug caught in browser QA where `whileInView` on a `y: 105%` child clipped inside `overflow-hidden` never fired) and added optional `accentPeriod` support for real typographic accent periods.
    - `Magnetic`: always passes `style={{ x, y }}` with `motion-reduce:transform-none!` (avoiding SSR vs client `style` mismatch when `useReducedMotion()` is `true` on initial client render).
    - `DecodeText`: verified SSR and first client render already emit identical markup and styles (`scrambled` starts `null`, `isInView` starts `false`).
  - **Hero layout (`src/components/chapters/Identity.tsx`)**: reserved `<div data-hero-scene aria-hidden="true" />` above the hero text on mobile and behind (`z-0`) the `z-10` hero text block on desktop so nothing overlaps `"HELLO, I'M"` or the hero text block.
- **Font fallback fix (`src/pages/_app.tsx`)**:
  - Restored `ui-monospace, SFMono-Regular, Menlo, monospace` and `system-ui, -apple-system, sans-serif` fallbacks on `:root` `--font-mono`, `--font-jetbrains-mono`, and `--font-body` so `.hud-label` never falls back to serif when offline or while swapping fonts.
- **Chapter logic and unit tests (`src/lib/chapters.ts`, `src/lib/chapters.test.ts`)**:
  - Wrote failing tests first in `src/lib/chapters.test.ts`, confirmed failure with `bun test src/lib/chapters.test.ts`, then implemented `src/lib/chapters.ts`.
  - Exported `CHAPTERS` (7 chapters: `identity` through `contact`), `ChapterId`, `activeChapterIndex(tops, scrollY, viewportHeight)` (40% trigger line, clamped to `[0, tops.length - 1]`), and `formatChapter(index)` (`"SYS 0n / 07 - NAME"`, index clamped).
- **Global HUD chrome (`src/components/chrome/`)**:
  - `useActiveChapter.ts`: tracks mounted chapter `<section>` elements by `CHAPTERS` IDs on `scroll`, `resize`, and `ResizeObserver` on `document.body`.
  - `HudFrame.tsx`: fixed `aria-hidden` viewport frame (`10px` mobile / `16px` desktop inset), 12-column desktop / 4-column mobile guide lines, corner and mid-edge crosshairs, and ruler ticks; smoothly adapts colors when inverted chapter (`discipline`) is active.
  - `Nav.tsx`: fixed top bar inside the HUD frame with `AP.` mark, desktop links (`WORK`, `EXPERIENCE`, `SERVICES`, `CONTACT`) using `RollLabel` and active-chapter highlighting, optional `right` slot (for Task 5 `SoundToggle`), `"● AVAILABLE FOR WORK"` indicator, and mobile `MENU` trigger.
  - `MobileMenu.tsx`: full-screen shadcn `Sheet` with staggered links, chapter codes, status metadata, and smooth-scroll navigation that closes the sheet before scrolling.
  - `StatusBar.tsx`: fixed bottom bar showing `formatChapter(activeIndex)`, scroll progress bar (`scaleX` driven by `useScroll().scrollYProgress`), and `"UTC+07:00 · UPTIME 06Y"` (compact `"UTC+07 · 06Y"` on narrow mobile) computed via `yearsActive()`.
  - `Cursor.tsx`: fine-pointer crosshair with `X 0000 Y 0000` mono readout updated via `requestAnimationFrame` refs (no per-pixel React re-renders), hidden on touch, under reduced motion, or over text inputs.
- **Page shell (`src/components/Container.tsx`, `src/pages/index.tsx`)**:
  - Rewrote `Container.tsx` body while preserving the full `<Head>` SEO metadata block and updating `theme-color` to `#0E0C14`. Added skip link to `#identity`, removed old nav/mobile menu/footer/preloader wiring from `Container.tsx` (old files kept on disk until Tasks 5 and 7 per plan).
  - Rewrote `src/pages/index.tsx` to compose `Identity`, `Discipline`, and `Experience`.
- **Chapters 01–03 (`src/components/chapters/`)**:
  - `Identity.tsx`: `id="identity"`, reserved `<div data-hero-scene />`, `"HELLO, I'M"` + `"ID // SOFTWARE ENGINEER"` `DecodeText` eyebrow (with mobile `"● AVAILABLE"`), `"AJI PRASETYO."` `RevealText` display heading with real accent period, `heroTagline`, `heroStack` badges (including `TypeScript`), and `"SEE THE WORK ↓"` (`#work`) + `"GET IN TOUCH"` (`#contact`) `RollLabel` buttons. No mockup annotations shipped.
  - `Discipline.tsx`: `id="discipline"`, inverted `#ECEAF3` / `#0E0C14` surface with scroll-driven `clipPath` wipe on enter/exit (disabled to static solid surface under `prefers-reduced-motion`), `"02 // DISCIPLINE"`, `"Mobile to metal.\nShipping since 2020."`, `disciplines` rows (using `"AI Engineering"`), `"ENGINEER."` display heading, overview paragraph, and `aboutStats` readouts (`6+`, `29`, `10`) with factual sub-labels.
  - `Experience.tsx`: `id="experience"`, `"03 // EXPERIENCE"`, `"EXPERIENCE."`, live entry-count log line, 5-column desktop log header (`PERIOD`, `COMPANY`, `ROLE`, `STACK`, `DETAIL`), shadcn `Accordion` rows using `experiences` data (`"Software & AI Engineer"` on DSI Apr 2025, `—` when `tech` is empty, no mockup annotations), and `"SHOW ALL (13)"` / `"SHOW LESS"` toggle with staggered reveal for entries 5–13.

## Check Output

- **`bun test`** (exit 0):
  - `17 pass, 0 fail, 174 expect() calls` across `src/data/content.test.ts` (8), `src/lib/scramble.test.ts` (5), and `src/lib/chapters.test.ts` (4).
- **`bun run type-check`** (`tsc --noEmit`, exit 0):
  - Clean, no errors.
- **`bun run lint`** (`eslint .`, exit 0):
  - Clean, 0 errors, 0 warnings.
- **`bun run build`** (`next build`, exit 0):
  - Compiled with Turbopack; static pages (`/`, `/404`) generated and exported cleanly.

## Browser Verification (against `design/exports/desktop-01..03` and `mobile-01..02`)

- Inspected live dev server (`http://localhost:3123`) in Playwright at `1440x900`, `390x844`, `768x900`, `1024x900`, and `1920x1080` (review captures saved under gitignored `design/review/`).
- Verified 0 console errors and 0 React warnings on `/`, including on full page reload with `prefers-reduced-motion: reduce` emulated (confirming zero hydration mismatches, `h1` opacity `1` / transform `none`, and static inverted Discipline surface).
- Verified 0 horizontal overflow (`scrollWidth <= innerWidth`) across all five widths (`390`, `768`, `1024`, `1440`, `1920`).
- Verified interactive flows: `SHOW ALL (13)` expands from 4 to 13 accordion items and toggles back via `SHOW LESS`; `MobileMenu` opens and closes cleanly on `390x844`; active chapter indicator and inverted chrome switch accurately across `SYS 01` → `SYS 02` → `SYS 03`.
- Visual bugs caught and fixed during browser comparison:
  1. `RevealText` `whileInView` not triggering inside `overflow-hidden` mask -> moved `useInView` to outer element.
  2. `_app.tsx` overwriting `--font-mono` without monospace fallbacks -> restored fallback font stack.
  3. `Experience` desktop grid wrapping `COMPANY`/`ROLE`/`STACK` onto a second row -> aligned DOM order and explicit mobile grid placement.
  4. `HudFrame` corners/ruler ticks hidden beneath `Nav`/`StatusBar` -> split guide lines (`z-20`) and frame border/crosshairs/ticks (`z-50`).
  5. Mobile `StatusBar` truncating `SYS 01 / 07 - IDENTITY` -> switched mobile layout to compact flex sizing so full label renders without ellipsis.
  6. Desktop vertical rhythm on `Discipline` and `Experience` tightened so each chapter frames cleanly inside a `1440x900` viewport.

## Notes / Anything Not Done

- No commits were created per worker rules.
- Navigation links to `#work`, `#services`, and `#contact` (and Identity CTAs to `#work` / `#contact`) are wired through `useSmoothScroll().scrollToId` and safely no-op until Task 4 creates those sections.
- `Preloader.tsx`, `Footer.tsx`, `SplineScene.tsx`, `Home.module.css`, and `Container.module.css` remain untouched on disk for removal in Tasks 5–7 as scheduled by the plan.
