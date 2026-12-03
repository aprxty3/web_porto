# Task 4 Report: Chapters 04–07 (Work, Services, Stack, Contact) and Lead Note Fix

## Summary of Changes

- **Lead note fix targeting Task 4 (`src/components/chapters/Identity.tsx`)**:
  - Updated the hero eyebrow from `"ID // SOFTWARE ENGINEER"` to `"ID // SOFTWARE & AI ENGINEER"` to match the owner's positioning.
- **Project helpers and unit tests (`src/lib/projects.ts`, `src/lib/projects.test.ts`)**:
  - Wrote failing tests first in `src/lib/projects.test.ts`, confirmed failure with `bun test src/lib/projects.test.ts`, then implemented `src/lib/projects.ts`.
  - Exported `FEATURED_WORK` (`["Dexter", "Torcons"]`), `splitWork(projects)` (preserves `FEATURED_WORK` order, skips missing titles, puts remaining projects in `rest`), `primaryLink(item)`, `formatLinkHost(href)`, and `linkCaption(item)` (`"NO PUBLIC LINK"` when empty, else uppercase hostname without `www.`).
- **Chapter 04: Selected Work (`src/components/chapters/Work.tsx`)**:
  - Implemented `<section id="work" aria-labelledby="work-heading">` with `"04 // SELECTED WORK"` (`DecodeText`), `"SELECTED\nWORK."` (`RevealText` with real accent period), and shadcn `Tabs` (`WORK 15`, `PERSONAL & OPEN SOURCE 12` / compact `OSS 12` on narrow mobile, `GAMES 02`) with crossfade transitions on tab switch (hydration-safe `initial={false}` on initial render, fade-only under `prefers-reduced-motion`).
  - **WORK tab**: desktop/tablet numbered index strip (`01 DEXTER` .. `06 CALLINK ...` + `+09 MORE WORK`) that highlights the work item in view on scroll and smooth-scrolls to featured blocks or cards (auto-expanding `SHOW ALL` if a target card is collapsed); two alternating featured FIG blocks (`Dexter` and `Torcons`) with scroll-linked `useScroll`/`useTransform` scale + parallax inside `FIG. 01` / `FIG. 02` frames (disabled via `motion-reduce:transform-none!`), metadata grid (`COMPANY`, `STACK`, `LINKS`), description, and `"VIEW PROJECT →"` button when `primaryLink` exists; compact 3-column shadcn `Card` grid for `rest` showing the first 6 + `"SHOW ALL WORK (15)"` / `"SHOW LESS"` toggle with staggered reveal.
  - **PERSONAL & OPEN SOURCE tab**: same `ProjectCard` grid for `personalProjects` (no index strip or featured blocks).
  - **GAMES tab**: same `ProjectCard` grid for `games` without a tech badge row.
  - Missing `image` renders a mono `"NO PREVIEW"` frame; card footers use `linkCaption` (`"NO PUBLIC LINK"` when empty, clickable external link with `↗` plus any secondary links when present). No mockup design annotations (`"3-COL SHADCN CARDS"`, etc.) shipped.
- **Chapter 05: Services (`src/components/chapters/Services.tsx`)**:
  - Implemented `<section id="services" aria-labelledby="services-heading">` with `"05 // SERVICES"`, `"WHAT I DO."` (`RevealText` with accent period), and live capability count (`CAPABILITIES // 07 SERVICES`).
  - Interactive numbered rows from `services` (including `"AI Engineering"` and verified `tags` from `content.ts`, no mockup hover annotations). Hover and keyboard focus highlight the row, slide in the left accent bar, and nudge the right arrow in accent color; clicking smooth-scrolls to `#contact`.
- **Chapter 06: Stack (`src/components/chapters/Stack.tsx`, `src/styles/globals.css`)**:
  - Implemented `<section id="stack" aria-labelledby="stack-heading">` with `"06 // DAILY DRIVERS"`, `sr-only` heading, two opposing marquee tracks from `stackMarquee` alternating solid and outlined (`text-stroke`) typography whose speed reacts to scroll velocity (`useVelocity` + `useSpring` + `useAnimationFrame`), pausing offscreen (`useInView`) and staying completely static under `prefers-reduced-motion`. Duplicate marquee copies are marked `aria-hidden="true"`.
  - Updated `.text-stroke` in `src/styles/globals.css` to use `paint-order: stroke fill` with background fill over a 2px stroke so Clash Grotesk Variable glyph contour overlaps are masked cleanly.
  - Rendered the 4-column `stackCategories` matrix (`CAT.01 MOBILE`, `CAT.02 BACKEND`, `CAT.03 AI ENGINEERING`, `CAT.04 DATA & RUNTIME`) below the marquee. No mockup marquee caption shipped.
- **Chapter 07: Contact (`src/components/chapters/Contact.tsx`)**:
  - Implemented `<section id="contact" aria-labelledby="contact-heading">` with `"07 // CONTACT"`, `"STATUS // AVAILABLE FOR WORK"` (and mobile `"● AVAILABLE FOR WORK"`), `"LET'S BUILD\nSOMETHING."` reveal, updated copy (`mobile, backend, and AI engineering`), primary `mailto:d.ajiprasetyo43@gmail.com` button wrapped in `Magnetic`, secondary `Telegram @aprxty` outline button, `"BASE // INDONESIA (UTC+07:00)"`, numbered `DIRECT CHANNELS // SOCIALS` rows (`GITHUB`, `LINKEDIN`, `TELEGRAM`, `ITCH.IO` with verified URLs), and bottom colophon with `"RETURN TO TOP ↑"` button scrolling to `#identity`. Excluded `"RESPONSE < 24H"` and relocation claims per spec.
- **Page composition (`src/pages/index.tsx`)**:
  - Composed all seven chapters (`Identity`, `Discipline`, `Experience`, `Work`, `Services`, `Stack`, `Contact`) inside `Container`.

## Check Output

- **`bun test`** (exit 0):
  - `21 pass, 0 fail, 187 expect() calls` across `src/data/content.test.ts` (8), `src/lib/scramble.test.ts` (5), `src/lib/chapters.test.ts` (4), and `src/lib/projects.test.ts` (4).
- **`bun run type-check`** (`tsc --noEmit`, exit 0):
  - Clean, no errors.
- **`bun run lint`** (`eslint .`, exit 0):
  - Clean, 0 errors, 0 warnings.
- **`bun run build`** (`next build`, exit 0):
  - Compiled with Turbopack; static pages (`/`, `/404`) generated and exported cleanly.

## Browser Verification (against `design/exports/desktop-04..07` and `mobile-03..05`)

- Inspected live dev server (`http://localhost:3124`) in Playwright at `1440x900` and `390x844` (review captures saved under gitignored `design/review/`), and checked horizontal overflow across all five spec widths (`390`, `768`, `1024`, `1440`, `1920`).
- Verified `0` console errors and `0` warnings on normal page load, and `0` console errors / hydration mismatches on fresh reload with `prefers-reduced-motion: reduce` emulated (confirming `Stack` marquee tracks stay static at `transform: none`).
- Verified `0px` horizontal overflow (`scrollWidth === innerWidth`) at `390`, `768`, `1024`, `1440`, and `1920`.
- Verified hero eyebrow renders `"ID // SOFTWARE & AI ENGINEER"`.
- Verified interactive flows:
  - `SHOW ALL WORK (15)` expands the compact grid from `6` to `13` cards and collapses back to `6` via `SHOW LESS`.
  - Switching to `PERSONAL & OPEN SOURCE 12` renders `12` cards with no index strip or featured blocks; switching to `GAMES 02` renders `2` cards with `0` tech badges; switching back to `WORK 15` restores the Work tab cleanly.
  - `RETURN TO TOP ↑` smoothly scrolls from `#contact` back to top (`#identity`).
  - Bottom `StatusBar` updates accurately across `SYS 04 / 07 - SELECTED WORK`, `SYS 05 / 07 - SERVICES`, `SYS 06 / 07 - STACK`, and `SYS 07 / 07 - CONTACT`.
- Visual bugs caught and fixed during browser comparison:
  1. `TabsTrigger` flex layout removed the space before the count in `PERSONAL & OPEN SOURCE 12` / `OSS 12` -> added `gap-1.5` and explicit label/count spans.
  2. `Work` header right column was right-aligned on desktop, diverging from `desktop-04-work.png` -> switched to left-aligned above the tabs and balanced the index strip across the full width.
  3. `Services` section height (`1009px`) clipped row `07` below `1440x900` -> tightened desktop row/header vertical rhythm so all `7` rows frame cleanly inside `900px`.
  4. `Stack` outlined display text exposed Clash Grotesk Variable internal contour overlaps, and the 7-item first track produced two adjacent solid words at the wrap seam -> added `paint-order: stroke fill` to `.text-stroke`, removed marquee top/bottom borders to match `desktop-06-stack.png`, and offset outline parity across duplicated groups so every adjacent pair alternates solid and outline seamlessly.

## Notes / Anything Not Done

- No commits were created per worker rules.
- `AGENTS.md` (auto-generated by `next dev`) was left untouched.
- `Preloader.tsx`, `Footer.tsx`, `SplineScene.tsx`, `Home.module.css`, and `Container.module.css` remain untouched on disk for Tasks 5–7 as scheduled by the plan.
