# Task 5 Report: Boot Loader and Web Audio Sound

## Summary of Changes

- **Boot progress & session helpers (`src/lib/boot.ts`, `src/lib/boot.test.ts`)**:
  - Wrote failing tests first in `src/lib/boot.test.ts`, confirmed failure via `bun test src/lib/boot.test.ts src/lib/audio`, then implemented `src/lib/boot.ts`.
  - Exported `BOOT_KEY` (`"ap:booted"`), `bootProgress` (defaults `minMs = 2200`, `maxMs = 6000`; enforces minimum duration, readiness gating, `readyTotal === 0` treated as ready, hard cap at `maxMs`, clamped integer `0–100`), `shouldSkipBoot`, and `markBooted` (both swallow storage exceptions cleanly for private browsing / blocked storage).
- **Sound state machine (`src/lib/audio/soundState.ts`, `src/lib/audio/soundState.test.ts`)**:
  - Exported `SoundState` (`"off" | "on" | "suspended"`), `SoundEvent` (`"enable" | "disable" | "hidden" | "visible"`), and exhaustive `nextSoundState(state, event)` handling toggle and tab-visibility transitions without losing user preference.
- **Hand-written Web Audio engine (`src/lib/audio/engine.ts`, `src/lib/audio/engine.test.ts`)**:
  - Exported `PAD_CHORDS` (four calm technical voicings within `110–329.63 Hz`), `chordAt(step)`, `isAudioContextSupported()`, `AudioEngine`, and `createAudioEngine(createContext?)`.
  - Browser path checks `AudioContext` / `webkitAudioContext` availability without constructing an `AudioContext` until an explicit user click (`start()`).
  - `start()` is guarded by a single in-flight promise (idempotent, never builds duplicate graphs or stacked oscillators), catches context construction and `resume()` rejections cleanly (leaving `enabled === false`), plays a short rising 4-note boot chime, and fades in a fixed bank of 8 detuned sine/triangle pad oscillators through a lowpass filter and subtle feedback delay at ~`-18 dB` (`0.125`) over `~3s`, evolving chords every `~8s`.
  - `setEnabled` fades master gain over `~400ms`, `suspend()` / `resume()` pause and restore on tab visibility changes, and `tick()` emits a quiet UI click throttled to `80ms` only while enabled and active.
- **Pre-paint session skip & `<noscript>` fallback (`src/pages/_document.tsx`, `src/styles/globals.css`)**:
  - Added custom `src/pages/_document.tsx` (`<Html lang="en">`) with the inline pre-paint script checking `sessionStorage.getItem("ap:booted")` to set `document.documentElement.dataset.boot = "skip"`, inline CSS `html[data-boot="skip"] #boot{display:none}` (also in `globals.css`), and `<noscript><style>#boot{display:none}</style></noscript>`.
  - Added `@keyframes sound-bar` to `src/styles/globals.css` for the nav sound level indicator.
- **Sound provider, nav toggle, and UI ticks (`src/components/providers/SoundProvider.tsx`, `src/components/chrome/SoundToggle.tsx`, `src/components/chrome/Nav.tsx`, `src/components/chapters/Work.tsx`)**:
  - `SoundProvider` owns a single `AudioEngine`, exposes `useSound()` (`state`, `supported`, `enable`, `disable`, `tick`), uses `useSyncExternalStore` for hydration-safe Web Audio feature detection, drives `nextSoundState` on clicks and `document` `visibilitychange`, and disposes cleanly on unmount.
  - `SoundToggle` renders in `Nav`'s `right` slot with `aria-pressed`, `"SOUND ON"` / `"SOUND OFF"` label, inverted-chapter styling support, `44px` mobile tap target height, and 3 level bars that animate only when sound is on and `prefers-reduced-motion` is off; hidden if `!supported`.
  - Wired `tick()` to desktop `Nav` link hover (`onMouseEnter`) and `Work` tab switches (`handleTabChange`).
- **Boot loader & container wiring (`src/components/boot/BootLoader.tsx`, `src/components/Container.tsx`, `src/components/motion/RevealText.tsx`, `src/components/motion/DecodeText.tsx`)**:
  - Built server-rendered `BootLoader` (`id="boot"`, `role="dialog"`, `aria-modal="true"`) with inset HUD frame and corner crosshairs, cycling greetings `["Hello","Halo","Bonjour","Ciao","Olà","やあ","Hallå","Guten Tag"]` (static `"Hello."` under reduced motion), truthful `[ OK ]` boot logs computed from live `content.ts` counts (`29 PROJECTS · 13 ROLES · 07 SERVICES`), `document.fonts.ready`, readiness promises, and real Web Audio support.
  - Tracks `[document.fonts.ready, window load]` via `bootProgress`, locks page scroll and pauses Lenis while active, focuses `"ENTER WITH SOUND"` once the gate opens at `100%` alongside `"ENTER SILENT"`, persists `ap:booted` via `markBooted`, and plays the curved SVG curtain slide-up exit (or simple opacity fade with no SVG curve under `prefers-reduced-motion`).
  - Exported `BootReadyProvider` / `useBootReady` so `RevealText` and `DecodeText` begin hero reveals right as the boot curtain exits (or immediately on skipped repeat visits).
  - Updated `Container.tsx` to wrap in `SoundProvider`, pass `<SoundToggle />` to `Nav`, mount `BootLoader` inside `<AnimatePresence>`, and handle repeat-visit skip without hydration mismatch or flash.
  - Deleted legacy `src/components/Preloader.tsx`.

## Check Output

- **`bun test`** (exit 0):
  - `34 pass, 0 fail, 275 expect() calls` across 7 files (`content.test.ts`, `scramble.test.ts`, `chapters.test.ts`, `projects.test.ts`, `boot.test.ts`, `soundState.test.ts`, `engine.test.ts`).
- **`bun run type-check`** (`tsc --noEmit`, exit 0):
  - Clean, no errors.
- **`bun run lint`** (`eslint .`, exit 0):
  - Clean, 0 errors, 0 warnings.
- **`bun run build`** (`next build`, exit 0):
  - Compiled with Turbopack; static pages (`/`, `/404`) generated and exported cleanly.
  - Verified `out/index.html` contains `id="boot"`, pre-paint `ap:booted` / `data-boot="skip"` script + CSS, `<noscript><style>#boot{display:none}</style></noscript>`, and full server-rendered page content (`AJI PRASETYO`) underneath.

## Browser Verification

Verified live dev server (`http://localhost:3125`) in Playwright across desktop (`1440x900`) and mobile (`390x844`), auditing `AudioContext` lifecycle, DOM state, console output, and screenshots (saved under gitignored `design/review/`):

- **Boot flow & sound gate (`1440x900`, fresh session)**:
  - Boot overlay appears immediately with scroll locked (`overflow: hidden`), curved SVG curtain ready, truthful logs including `29 PROJECTS`, and `0` `AudioContext` constructions before click.
  - At `100%`, `"ENTER WITH SOUND"` receives keyboard focus automatically alongside `"ENTER SILENT"`.
  - Clicking `"ENTER WITH SOUND"` sets `sessionStorage["ap:booted"] = "1"`, runs the curved curtain exit and unmounts `#boot`, unlocks scroll, reveals hero heading (`opacity: 1`), creates `1` `AudioContext` (`running`, `12` oscillators = 4 chime + 8 pad voices), and sets `SoundToggle` to `"SOUND ON"` (`aria-pressed="true"`, `animationName: "sound-bar"`).
  - Toggling OFF -> ON switches `aria-pressed` (`false` -> `true`) with `1` `AudioContext` and `0` additional oscillators (`12 === 12`). Hovering a nav link fires a single UI tick (`12 -> 13`).
  - Dispatching `visibilitychange` (hidden -> visible) while ON suspends and resumes the `AudioContext` (`suspends: 0 -> 1`, `resumes: 1 -> 2`). Repeating while muted keeps `aria-pressed="false"` and does not resume.
- **Session skip (same-tab reload)**:
  - Immediately on `domcontentloaded`, `document.documentElement.dataset.boot === "skip"` and `#boot` has `display: none` (zero flash), then unmounts on hydration.
  - Sound starts `"SOUND OFF"` (`aria-pressed="false"`, `0` `AudioContext` constructions). Clicking the nav toggle activates sound cleanly (`1` `AudioContext`, `"SOUND ON"`).
- **Silent entry & mobile (`390x844`, fresh session)**:
  - `0px` horizontal overflow during boot and after entering via `"ENTER SILENT"`.
  - `0` `AudioContext` constructions, mobile `SoundToggle` displays `"SOUND OFF"` at `44px` height alongside `MENU`.
- **Reduced motion (`prefers-reduced-motion: reduce`, fresh session)**:
  - `0` console errors, `0` page errors, `0` hydration warnings (only Motion's standard dev-mode reduced-motion info warning).
  - Greeting stays static (`"Hello."`), no curved SVG curtain is rendered (`#boot svg` absent), exit fades cleanly, and `SoundToggle` bars stay static (`animationName: "none"`) even when `"SOUND ON"`.

## Notes / Anything Not Done

- No commits were created per worker rules.
- `AGENTS.md` (auto-generated by `next dev`) was left untouched.
- `src/styles/Container.module.css` remains on disk for Task 7 cleanup as scheduled in the plan.
- Task 6 (`preloadHeroScene()`) will append the 3D scene chunk preload to `createBootReadiness()` in `Container.tsx`.
