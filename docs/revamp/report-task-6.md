# Task 6 Report: Hero 3D Scene (R3F), Poster, Spline Removal, and CSP

## Summary of Changes

- **Device capability gate (`src/lib/device.ts`, `src/lib/device.test.ts`)**:
  - Wrote failing tests first in `src/lib/device.test.ts`, confirmed failure via `bun test src/lib/device.test.ts`, then implemented `src/lib/device.ts`.
  - Exported `DeviceEnv`, `canRunHeroScene(env)` (returns `false` for `reducedMotion`, `saveData`, missing `webgl`, `deviceMemory <= 4`, or `hardwareConcurrency <= 4`; treats `undefined` memory/cores as allowed when other checks pass), and SSR-safe `readDeviceEnv()` (probes WebGL2/WebGL and releases the probe context immediately via `WEBGL_lose_context`).
- **Hero card definitions (`src/components/scene/cards.ts`)**:
  - Exported `CardSpec`, `HERO_CARDS` (8 cards: `KOTLIN`, `FLUTTER`, `GO`, `RUST`, `DOCKER`, `TYPESCRIPT`, `PYTHON`, `POSTGRESQL` across `near` / `mid` / `far` tiers), `MOBILE_CARD_LABELS` (5 cards: `KOTLIN`, `FLUTTER`, `RUST`, `GO`, `TYPESCRIPT`), `MOBILE_CARD_SLOTS`, `CARD_TIER_STYLE`, and inline `64x64` SVG path data (`CARD_ICON_PATHS`) with zero Three/R3F imports and zero external dependencies.
  - Desktop card coordinates occupy two clear zones around the hero typography: 5 cards in the upper band (below the top nav bar and above `"HELLO, I'M"`) and 3 cards in the lower-right quadrant (below `"AJI PRASETYO."` and to the right of the tagline, badges, and CTA buttons).
- **React Three Fiber hero canvas (`src/components/scene/CardsCanvas.tsx`)**:
  - Built dark-glass cards using drei `RoundedBox` + standard materials, a thin `#9B87F5` emissive rim bezel, and crisp `512x640` `CanvasTexture` faces drawn locally via `Path2D` (redraws once `document.fonts.ready` settles for `JetBrains Mono` and disposes textures on unmount). Zero network fetches (no drei `Environment` presets or remote fonts).
  - Wired drei `Float` idle motion, a lerped `CameraRig` following desktop pointer parallax, passive scroll-linked radial drift-apart and opacity fade as the hero scrolls away, and desktop pointer hover that lifts the card forward (`+Z`), straightens its tilt, and brightens its rim and face label (via `eventSource` bound to `<section id="identity">` so hero buttons stay unobstructed).
  - Capped `dpr={[1, 1.5]}` on desktop and `dpr={1}` on mobile (`< 768px`), renders the 5-card `MOBILE_CARD_LABELS` arc in the mobile top slot, attaches `webglcontextlost` recovery to fall back to the poster, and pauses the render loop (`frameloop="never"`) whenever the hero container leaves the viewport (`IntersectionObserver`) or the tab is hidden (`visibilitychange`).
- **Lazy scene gate, poster fallback, and boot readiness (`src/components/scene/HeroScene.tsx`, `src/components/chapters/Identity.tsx`, `src/components/Container.tsx`, `src/components/boot/BootLoader.tsx`)**:
  - Exported `preloadHeroScene()` (cached dynamic import of `CardsCanvas`) and `<HeroScene eventSourceRef={...} />`, dynamically loading `CardsCanvas` with `ssr: false` only after `useBootReady()` hands off and `canRunHeroScene(readDeviceEnv())` passes.
  - Added a React `SceneErrorBoundary` and WebGL context-loss handler falling back to `<Image src="/assets/hero-poster.webp" alt="" fill ... />` (rendered without `priority`/`preload` so the hero `<h1>` remains the LCP element).
  - Mounted `<HeroScene />` in `Identity.tsx`'s `[data-hero-scene]` slot (`h-[210px] sm:h-[225px]` stacked above hero copy on mobile; `md:absolute md:inset-0` behind clear zones on desktop).
  - Appended `preloadHeroScene()` to `createBootReadiness()` in `Container.tsx` when `canRunHeroScene(readDeviceEnv())` passes, and updated `BootLoader.tsx`'s runtime log line (`HERO SCENE LOADING` -> `HERO SCENE READY`).
- **Static hero poster (`public/assets/hero-poster.webp`)**:
  - Captured the finished 1440x900 3D hero scene canvas over `#0E0C14` (without HUD chrome or typography) and encoded it as WebP (`17,142 bytes` / `17 KB`, well under the `120 KB` cap).
- **Spline removal and tightened CSP (`package.json`, `bun.lock`, `vercel.json`)**:
  - Deleted `src/components/SplineScene.tsx`, `public/assets/scene.splinecode`, and `public/assets/scene-poster.webp`.
  - Removed `@splinetool/react-spline` and `@splinetool/runtime` via `bun remove`.
  - Updated `vercel.json` `Content-Security-Policy`: dropped `https://cdn.spline.design`, `https://unpkg.com`, `https://www.gstatic.com`, `https://fonts.gstatic.com`, `'wasm-unsafe-eval'`, **and** `'unsafe-eval'`. Tested the exported production build with this exact policy enforced and confirmed `'unsafe-eval'` is not required (`0` CSP violations).

## Check Output

- **`bun test`** (exit 0):
  - `41 pass, 0 fail, 285 expect() calls` across 8 files (including 7 new unit tests in `src/lib/device.test.ts`).
- **`bun run type-check`** (`tsc --noEmit`, exit 0):
  - Clean, no errors.
- **`bun run lint`** (`eslint .`, exit 0):
  - Clean, 0 errors, 0 warnings.
- **`bun run build`** (`next build`, exit 0):
  - Compiled cleanly with Turbopack; static pages (`/`, `/404`) generated and exported to `out/`.
  - Verified lazy chunk split in `out/index.html`: none of the initial `<script>` tags contain `WebGLRenderer`, `@react-three`, or `RoundedBox`; Three/R3F/drei is isolated in its own lazy chunk (`out/_next/static/chunks/0agac3vq_2d_v.js`).

## Browser Verification

Verified both the dev server and the production static export (`out/` served with the exact tightened `vercel.json` CSP header, minus `upgrade-insecure-requests` for loopback HTTP) in Playwright across desktop (`1440x900`), mobile (`390x844`), and emulated `prefers-reduced-motion: reduce` (screenshots saved under gitignored `design/review/`):

- **Desktop (`1440x900`, `prefers-reduced-motion: no-preference`)**:
  - Boot loader preloads the hero scene chunk, reaches `100%`, hands off cleanly, and mounts the WebGL canvas (`data-scene-mode="canvas"`, `cardCount="8"`, `0px` horizontal overflow).
  - Visual check confirms zero overlap on `"HELLO, I'M"`, `"ID // SOFTWARE & AI ENGINEER"`, `"AJI PRASETYO."`, tagline, stack badges, CTA buttons, or the top nav bar.
  - Hovering the `RUST` card lifts it forward, straightens its tilt, and brightens its `#9B87F5` rim and face label without touching the top nav bar.
  - Scrolling partway visibly drifts cards outward and fades them; scrolling past the hero flips `data-frameloop` from `"always"` to `"never"`, and scrolling back resumes `"always"`.
  - Dispatching `visibilitychange` (`hidden` -> `visible`) flips `data-frameloop` `"never"` -> `"always"`.
- **Mobile (`390x844`, `prefers-reduced-motion: no-preference`)**:
  - Renders the 5-card `MOBILE_CARD_LABELS` arc inside the `210px` scene slot stacked cleanly above `"HELLO, I'M"` (`cardCount="5"`, `0px` horizontal overflow, zero text overlap).
- **Reduced motion (`prefers-reduced-motion: reduce`, `1440x900` and `390x844`)**:
  - Renders `data-scene-mode="poster"` with `<img src="/assets/hero-poster.webp" alt="">` loaded cleanly (`naturalWidth > 0`), `0` `<canvas>` elements mounted, `0` fetches of the lazy Three/R3F chunk, and `0px` horizontal overflow at both desktop and mobile widths.
- **Production CSP & network audit**:
  - `0` `securitypolicyviolation` events (confirming `'unsafe-eval'` and `'wasm-unsafe-eval'` are safely removed).
  - `0` external network requests (`100%` self-hosted assets and local `CanvasTexture` drawing).
  - `0` console errors and `0` page errors across all runs.

## Open Lead Notes Addressed

- **Hero layout**: Verified visually and via bounding boxes at `1440x900` and `390x844` that no 3D card overlaps `"HELLO, I'M"` or any part of the hero text block, and that the mobile scene slot above the hero text is filled by the 5-card R3F scene (or `hero-poster.webp` under reduced motion).
- **About copy & generated files**: Discipline copy was not modified; `AGENTS.md` was left untouched.

## Notes / Anything Not Done

- No commits were created per worker rules.
- Remaining legacy files/deps (`Footer.tsx`, `Home.module.css`, `Container.module.css`, `vanilla-tilt`, etc.) are left for Task 7 cleanup as scheduled in the plan.
