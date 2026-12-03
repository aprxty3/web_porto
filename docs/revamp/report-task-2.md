# Task 2 Report: Motion Primitives and Smooth Scroll

## Summary of Changes

- **Scramble utility and unit tests (`src/lib/scramble.ts`, `src/lib/scramble.test.ts`)**:
  - Wrote failing tests first in `src/lib/scramble.test.ts`, confirmed failure with `bun test src/lib/scramble.test.ts` (missing module), then implemented `src/lib/scramble.ts`.
  - Exported `SCRAMBLE_GLYPHS` and `scrambleFrame(target, progress, rand = Math.random)` with progress clamping to `[0, 1]`, revealed prefix length `Math.floor(target.length * progress)`, whitespace preservation at every progress, and exact target-length output.
- **Smooth scroll provider (`src/components/providers/SmoothScroll.tsx`)**:
  - Exported `<SmoothScrollProvider>` and `useSmoothScroll(): { scrollToId(id: string): void; lenis: Lenis | null }`.
  - Initializes `Lenis` with `{ autoRaf: true, lerp: 0.1 }` and destroys it on unmount; never instantiates `Lenis` when reduced motion is active (`useReducedMotion()` or `prefers-reduced-motion: reduce`).
  - `scrollToId` accepts IDs with or without a leading `#`, scrolls through `Lenis` when active, and falls back to native `Element.scrollIntoView` (`behavior: "auto"` under reduced motion, `"smooth"` otherwise).
- **In-page anchor wiring (`src/components/Container.tsx`, `src/pages/index.tsx`)**:
  - Wrapped `Container` contents in `<SmoothScrollProvider>` inside `<LazyMotion features={loadMotionFeatures} strict>`.
  - Routed `Container`'s `NavItem` hash links and `index.tsx`'s "Learn more" button (`#about`) through `useSmoothScroll().scrollToId`.
- **Motion primitive components (`src/components/motion/`)**:
  - `RevealText.tsx`: `<RevealText as?: "h1" | "h2" | "h3" | "p" text className? delay? id? />` splits `text` on `"\n"` and reveals each line with a masked `m.span` slide-up on first entry into view (`viewport={{ once: true, amount: 0.2 }}`), degrading to a short opacity fade under `useReducedMotion()`.
  - `DecodeText.tsx`: `<DecodeText text className? durationMs? />` (default `600`) runs `scrambleFrame` via `requestAnimationFrame` on first entry into view (`useInView(..., { once: true })`), exposes clean text to screen readers (`sr-only` + `aria-hidden` visual layer), and falls back to a fade without scrambling under `useReducedMotion()`.
  - `RollLabel.tsx`: `<RollLabel text className? />` renders two stacked copies with per-character staggered CSS `transform` roll on parent `group-hover` and `group-focus-visible`, with `sr-only` accessible text, `aria-hidden` visual copies, and `useReducedMotion()` + `motion-reduce:` fallbacks.
  - `Magnetic.tsx`: `<Magnetic strength? className?>{children}</Magnetic>` (default `0.3`) applies spring-interpolated pointer attraction via `m.div` + `useMotionValue`/`useSpring` on fine pointers (`(pointer: fine)` and `pointerType === "mouse"`), disabled under `useReducedMotion()`.

## Check Output

- **`bun test`** (exit 0):
  - `13 pass, 0 fail, 163 expect() calls` across `src/data/content.test.ts` (8 tests) and `src/lib/scramble.test.ts` (5 tests).
- **`bun run type-check`** (`tsc --noEmit`, exit 0):
  - Clean, no errors.
- **`bun run lint`** (`eslint .`, exit 0):
  - Clean, 0 errors, 0 warnings.
- **`bun run build`** (`next build`, exit 0):
  - Compiled successfully with Turbopack; static pages (`/`, `/404`) generated and exported cleanly.

## Notes / Anything Not Done

- No commits were created per worker rules.
- `scrollTo` in `src/lib/utils.ts` was left untouched for now (not listed for deletion in Task 2; can be cleaned up in Task 7 once unused across the codebase).
