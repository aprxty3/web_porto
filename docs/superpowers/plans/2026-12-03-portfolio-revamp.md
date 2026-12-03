# Portfolio Revamp ("System Console") Implementation Plan

> **For agentic workers (Antigravity):** implement ONE task at a time, in order. A task is done when
> every step's check passes. Then stop, write `docs/revamp/report-task-N.md` (what changed, check
> output, anything you could not do) and wait. The lead (Claude) reviews and commits; you never
> commit or push. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Rebuild the aprxty.site home page as the approved "System Console" design: seven
animated chapters, an R3F hero scene, a boot loader with a sound gate, and a browser-synthesized
soundtrack.

**Architecture:** Next.js 16 Pages Router static export, as today. `index.tsx` composes seven
chapter components inside a rewritten `Container` that holds SEO, HUD chrome, smooth scroll, sound
and the boot loader. Pure logic lives in `src/lib/*` with colocated `bun test` tests; React code
stays thin around it.

**Tech Stack:** Next 16, React 19, Tailwind v4, shadcn/ui, motion 14 (`LazyMotion` + `m.*`),
Lenis, three + @react-three/fiber 9 + @react-three/drei 10, Web Audio API, bun.

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-revamp-design.md` (read it first; this plan
does not repeat it). Visual reference: `design/exports/*.png`.

## Global Constraints

- Colors: bg `#0E0C14`, surface `#16131F`, line `rgba(236,234,243,0.10)`, fg `#ECEAF3`,
  muted `#8D8A9A`, accent `#9B87F5`; inverted chapter bg `#ECEAF3`, fg `#0E0C14`. One accent only.
- Fonts: display Clash Grotesk (existing `public/fonts/ClashGrotesk-Variable.woff2`), mono
  JetBrains Mono and body Geist via `next/font/google`. Radius 0-4px. 8px grid.
- No runtime network fetches of any asset (CSP `font-src 'self'`); no drei helper that downloads.
- Every animation honors `useReducedMotion()` from `motion/react`; under it: no Lenis, no
  parallax/scrubbing, fades only, 3D replaced by the poster.
- Audio never starts without a click in the current page load.
- No invented facts: every term on the page comes from `src/data/content.ts` or the spec; tests
  enforce this for tech/stack terms.
- Design annotations from the mockups are not shipped (see spec "Visual system"). The accent
  period after headings is a real "." in accent color, not the mockup's oversized circle.
- Decorative layers (HUD frame, cursor, 3D canvas, marquee duplicates) are `aria-hidden`.
- Use `m.*` components (LazyMotion is `strict`); switch `motion-features.ts` to `domMax` only if a
  layout animation needs it.
- Code style: no emoji, no numbered-step comments, comments only for non-obvious "why", no
  tracker IDs in comments. Follow existing lint rules (`bun run lint`).
- Checks for every task: `bun test`, `bun run type-check`, `bun run lint`, `bun run build` all exit 0.

## Review Focus

1. Storage blocked (Safari private mode, cookies disabled): `sessionStorage` throws. The boot must
   still run and finish, never crash or hang. Pinned in Task 5 `boot.test.ts`.
2. Readiness never resolves (slow font, 3D chunk fails to load): the boot still reaches 100 by its
   hard cap. Pinned in Task 5 `boot.test.ts`.
3. Audio unavailable (no `AudioContext`, constructor throws, `resume()` rejects): "ENTER WITH
   SOUND" still enters the site and the toggle shows OFF. Pinned in Task 5 `engine.test.ts`.
4. Tab hidden mid-play and rapid toggling: no stacked oscillators, and the state returns to what
   the user chose. Pinned in Task 5 `soundState.test.ts`.
5. Projects with no links or no image, and deep links/resize: cards show "NO PUBLIC LINK" or
   "NO PREVIEW" instead of breaking, and the chapter counter stays correct at the page bottom and
   top. Pinned in Task 4 `projects.test.ts` and Task 3 `chapters.test.ts`.

---

## File Structure

| Path | Responsibility |
|---|---|
| `src/data/content.ts` (modify) | All copy and data, including new `heroTagline`, `heroStack`, `disciplines`, `stackCategories`, `stackMarquee`, `yearsActive` |
| `src/data/content.test.ts` | Content revisions and the "no invented facts" guard |
| `src/styles/globals.css` (rewrite) | Tokens mapped to shadcn variables, base styles, HUD utilities |
| `src/pages/_app.tsx` (modify) | Fonts as CSS variables |
| `src/pages/_document.tsx` (new) | Pre-paint boot-skip script, `<noscript>` style |
| `src/pages/index.tsx` (rewrite) | Composes the seven chapters |
| `src/components/Container.tsx` (rewrite) | Head/SEO (kept), providers, chrome, boot loader |
| `src/components/ui/*` | shadcn: existing button, card + new tabs, badge, accordion, separator, sheet |
| `src/components/motion/*` | RevealText, DecodeText, RollLabel, Magnetic |
| `src/components/providers/SmoothScroll.tsx` | Lenis provider + `useSmoothScroll` |
| `src/components/providers/SoundProvider.tsx` | Audio engine context + `useSound` |
| `src/components/chrome/*` | HudFrame, Nav, MobileMenu, StatusBar, Cursor, SoundToggle, useActiveChapter |
| `src/components/chapters/*` | Identity, Discipline, Experience, Work, Services, Stack, Contact |
| `src/components/boot/BootLoader.tsx` | Replaces `Preloader.tsx` |
| `src/components/scene/*` | HeroScene (gate + poster + lazy), CardsCanvas (R3F), cards.ts |
| `src/lib/{scramble,chapters,projects,boot,device}.ts` + tests | Pure logic |
| `src/lib/audio/{soundState,engine}.ts` + tests | Sound state machine and Web Audio engine |

Deleted by the end: `SplineScene.tsx`, `Preloader.tsx`, `Footer.tsx`, `styles/Home.module.css`,
`styles/Container.module.css` (if unused), `public/assets/scene.splinecode`,
`public/assets/scene-poster.webp`, deps `@splinetool/*`, `vanilla-tilt` and any now-unused ones.

---

### Task 1: Foundation (deps, tokens, fonts, shadcn, content data)

**Files:**
- Modify: `package.json`, `src/styles/globals.css`, `src/pages/_app.tsx`, `src/data/content.ts`, `.gitignore`, `components.json` (only if the shadcn CLI rejects style `default`; then use `new-york`)
- Create: `src/components/ui/{tabs,badge,accordion,separator,sheet}.tsx` (via CLI), `src/data/content.test.ts`

**Interfaces:**
- Produces (in `src/data/content.ts`):
  - `heroTagline: string` = `"Software (Backend & Mobile) and AI Engineer."`
  - `heroStack: readonly string[]` = `["Flutter","Kotlin","Go","Python","Rust","TypeScript"]`
  - `type Discipline = { name: string; tools: string[] }`; `disciplines: Discipline[]` = Mobile (Flutter, Compose), Backend (Go, Python, Rust), AI Engineering (Fine-tuning, Serving)
  - `type StackCategory = { code: string; name: string; items: string[] }`; `stackCategories: StackCategory[]`: CAT.01 Mobile, CAT.02 Backend, CAT.03 AI Engineering, CAT.04 Data & Runtime, items as in `design/exports/desktop-06-stack.png` with TypeScript added to Backend, RLHF removed, "SQLITE FLOOR" written as "Floor SQLite"
  - `stackMarquee: [string[], string[]]` = `[["Flutter","Kotlin","Go","Python","Rust","TypeScript","PyTorch"], ["Apple MLX","PostgreSQL","Redis","Docker","FastAPI","Next.js"]]`
  - `Experience` gains `tech?: string[]`; `Service` gains `tags?: string[]` (drop `icon` if nothing renders it)
  - `careerStartYear: number` (exported) and `yearsActive(now?: Date): number`
- Changes: DSI entry with `duration` starting "Apr 2025" gets `jobTitle: "Software & AI Engineer"`; service "AI / LLM Infrastructure" becomes "AI Engineering".

- [ ] **Step 1: Install deps.** `bun add three @react-three/fiber@^9 @react-three/drei@^10 lenis` and `bun add -d @types/three @types/bun`. Keep Spline for now (the old page still uses it until Task 6).
- [ ] **Step 2: Add shadcn components.** `bunx shadcn@latest add tabs badge accordion separator sheet`. Check: files exist in `src/components/ui/`.
- [ ] **Step 3: Write the failing tests** in `src/data/content.test.ts` (`import { describe, expect, test } from "bun:test"`):
  - `heroTagline` equals `"Software (Backend & Mobile) and AI Engineer."`
  - the experience whose `duration` starts with `"Apr 2025"` has `jobTitle === "Software & AI Engineer"`
  - `services.map(s => s.service)` contains `"AI Engineering"` and no entry contains `"Infrastructure"`
  - `heroStack` contains `"TypeScript"`; no `stackCategories[].name` contains `"Infra"`
  - "no invented facts": build a lowercase corpus from `JSON.stringify` of `experiences`, `workProjects`, `personalProjects`, `games` and service descriptions; every item of `stackCategories`, `stackMarquee`, `heroStack` and every `service.tags` entry appears in it
  - each experience's `tech` terms appear in that experience's own `description` (case-insensitive)
  - every `image` of projects and games exists on disk: `existsSync(join("public", image))`
  - `yearsActive(new Date("2026-12-03"))` equals `2026 - careerStartYear`
- [ ] **Step 4: Run** `bun test src/data` and confirm the new tests FAIL.
- [ ] **Step 5: Update `content.ts`** with the interfaces above. Fill `Experience.tech` and `Service.tags` only with terms the tests accept (drop the mockup's invented ones, e.g. "GERMAN MARKET", "ADAPTIVE UI", if they fail).
- [ ] **Step 6: Run** `bun test src/data`. Expected: PASS.
- [ ] **Step 7: Tokens and fonts.** Rewrite `globals.css`: map the Global Constraints colors onto the shadcn variables (`--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`, `--border`, `--primary` = accent, `--ring` = accent, ...), dark only, `--radius: 2px`; expose `--font-display` (Clash Grotesk), `--font-mono`, `--font-body` as Tailwind theme fonts (`font-display`, `font-mono`, `font-sans`). In `_app.tsx`, load `Geist` and `JetBrains_Mono` from `next/font/google` with `variable` and drop DM Sans.
- [ ] **Step 8: Hygiene.** Add `design/reference/` and `design/review/` to `.gitignore`.
- [ ] **Step 9: Run all checks** (Global Constraints). Expected: all exit 0. The old page may look off with the new tokens; that is expected until Task 3.

### Task 2: Motion primitives and smooth scroll

**Files:**
- Create: `src/lib/scramble.ts`, `src/lib/scramble.test.ts`, `src/components/providers/SmoothScroll.tsx`, `src/components/motion/{RevealText,DecodeText,RollLabel,Magnetic}.tsx`

**Interfaces:**
- Produces:
  - `scrambleFrame(target: string, progress: number, rand: () => number): string` and `SCRAMBLE_GLYPHS: string`
  - `<SmoothScrollProvider>{children}</SmoothScrollProvider>`; `useSmoothScroll(): { scrollToId(id: string): void; lenis: Lenis | null }`. Native `scrollIntoView` fallback under reduced motion
  - `<RevealText as?: "h1"|"h2"|"h3"|"p" text: string className?: string delay?: number />`: lines split on `"\n"`, each line masked slide-up on first entry into view
  - `<DecodeText text: string className?: string durationMs?: number />` (default 600): runs `scrambleFrame` on first entry into view
  - `<RollLabel text: string />`: two stacked copies, per-letter staggered roll on parent hover/focus (`group`), CSS transforms only
  - `<Magnetic strength?: number>{child}</Magnetic>` (default 0.3), fine pointers only

- [ ] **Step 1: Write failing tests** in `src/lib/scramble.test.ts`:
  - `scrambleFrame("SYS 01", 1, () => 0)` equals `"SYS 01"`
  - `scrambleFrame("ABCD", 0.5, () => 0)` starts with `"AB"`, and chars 2-3 are in `SCRAMBLE_GLYPHS`
  - spaces are preserved at every progress: `scrambleFrame("A B", 0, () => 0)[1] === " "`
  - output length always equals target length; progress < 0 or > 1 is clamped
- [ ] **Step 2: Run** `bun test src/lib/scramble.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement `scramble.ts`.** Revealed prefix length = `Math.floor(target.length * progress)`; the rest takes glyphs picked with `rand`.
- [ ] **Step 4: Run** the test. Expected: PASS.
- [ ] **Step 5: Implement the provider and components** per the interfaces. Lenis: `autoRaf` on, `lerp ~0.1`, destroyed on unmount, never created under reduced motion. Wrap the app in `SmoothScrollProvider` inside `Container`, and route existing in-page anchors through `scrollToId`.
- [ ] **Step 6: Run all checks.** Expected: exit 0.

### Task 3: Page shell, chrome, chapters 01-03

**Files:**
- Create: `src/lib/chapters.ts`, `src/lib/chapters.test.ts`, `src/components/chrome/{HudFrame,Nav,MobileMenu,StatusBar,Cursor,useActiveChapter}.tsx|ts`, `src/components/chapters/{Identity,Discipline,Experience}.tsx`
- Modify: `src/components/Container.tsx` (rewrite body; keep the `<Head>` SEO block, set `theme-color` to `#0E0C14`), `src/pages/index.tsx` (rewrite)

**Interfaces:**
- Consumes: Task 1 data, Task 2 components.
- Produces:
  - `CHAPTERS` (readonly): `identity/IDENTITY`, `discipline/DISCIPLINE`, `experience/EXPERIENCE`, `work/SELECTED WORK`, `services/SERVICES`, `stack/STACK`, `contact/CONTACT`; `type ChapterId`
  - `activeChapterIndex(tops: number[], scrollY: number, viewportHeight: number): number`: the last index whose `top <= scrollY + viewportHeight * 0.4`, clamped to `[0, tops.length - 1]`
  - `formatChapter(index: number): string`, e.g. `"SYS 04 / 07 - SELECTED WORK"`, index clamped
  - `useActiveChapter(): number` (reads section tops by id, updates on scroll and resize)
  - Sections render as `<section id={chapterId} aria-labelledby=...>`; Identity reserves a scene slot `<div data-hero-scene />` (filled in Task 6)
  - `Nav` takes an optional `right?: React.ReactNode` slot (SoundToggle goes there in Task 5)

- [ ] **Step 1: Write failing tests** in `src/lib/chapters.test.ts` with `tops = [0, 900, 1800]`, viewport `900`:
  - scrollY `0` gives `0`; `600` gives `1`; `5000` gives `2`; `-50` gives `0`
  - `formatChapter(0) === "SYS 01 / 07 - IDENTITY"`, `formatChapter(3) === "SYS 04 / 07 - SELECTED WORK"`, `formatChapter(99) === "SYS 07 / 07 - CONTACT"`
- [ ] **Step 2: Run** `bun test src/lib/chapters.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement `chapters.ts`.** Run the test. Expected: PASS.
- [ ] **Step 4: Chrome.** HudFrame (fixed inset frame 16px/10px, corner crosshairs, ruler ticks, `aria-hidden`), Nav (desktop links WORK/EXPERIENCE/SERVICES/CONTACT with RollLabel; active link from `useActiveChapter`; "● AVAILABLE FOR WORK"), MobileMenu (shadcn Sheet, full screen, large staggered links, closes on navigate), StatusBar (`formatChapter`, progress line `scaleX` from page scroll progress, `UTC+07:00 · UPTIME 0nY` from `yearsActive()`), Cursor (crosshair + mono `X 0000 Y 0000`, only `(pointer: fine)`, hidden over inputs), skip link to `#identity`. Remove the old menu/footer from `Container`.
- [ ] **Step 5: Chapters 01-03** per mockups 01-03 with the spec revisions: Identity text (`heroTagline`, `heroStack` badges, buttons "SEE THE WORK ↓" to `#work` and "GET IN TOUCH" to `#contact`), Discipline (inverted, background wipe on enter/exit, `disciplines`, about paragraph, `aboutStats` readouts), Experience (shadcn Accordion log rows: period, company + jobType, role, `tech` badges if any; first 4 visible + "SHOW ALL (n)" revealing the rest with a stagger).
- [ ] **Step 6: Run all checks**, then `bun run dev` and confirm no console errors on `/`. Expected: exit 0, clean console.

### Task 4: Chapters 04-07 (Work, Services, Stack, Contact)

**Files:**
- Create: `src/lib/projects.ts`, `src/lib/projects.test.ts`, `src/components/chapters/{Work,Services,Stack,Contact}.tsx`
- Modify: `src/pages/index.tsx`

**Interfaces:**
- Consumes: Task 1 data, Tasks 2-3 components, `CHAPTERS`.
- Produces:
  - `FEATURED_WORK = ["Dexter", "Torcons"] as const`
  - `splitWork(projects: Project[]): { featured: Project[]; rest: Project[] }` (featured in `FEATURED_WORK` order, missing titles skipped)
  - `primaryLink(item: { links: Link[] }): Link | null`
  - `linkCaption(item: { links: Link[] }): string`: `"NO PUBLIC LINK"` when there are no links, else the first link's host without `www.` in upper case

- [ ] **Step 1: Write failing tests** in `src/lib/projects.test.ts`:
  - `splitWork(workProjects).featured.map(p => p.title)` equals `["Dexter", "Torcons"]` and `rest` has `workProjects.length - 2` items
  - `splitWork([])` returns `{ featured: [], rest: [] }`
  - `primaryLink({ links: [] }) === null`; `linkCaption({ links: [] }) === "NO PUBLIC LINK"`
  - `linkCaption({ links: [{ label: "x", href: "https://www.karomap.com/" }] }) === "KAROMAP.COM"`
- [ ] **Step 2: Run** `bun test src/lib/projects.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement `projects.ts`.** Run the test. Expected: PASS.
- [ ] **Step 4: Work chapter** per mockup 04: shadcn Tabs (WORK n / PERSONAL & OPEN SOURCE n / GAMES n) with crossfade. WORK: index strip of work titles (click scrolls to the featured block or the card, opening SHOW ALL if needed; highlights the block in view), two featured FIG blocks (screenshot with slight scroll parallax/scale, metadata grid, description, "VIEW PROJECT →" when `primaryLink` exists), then a Card grid of `rest` (first 6 + "SHOW ALL WORK (n)"). PERSONAL & OSS and GAMES: the same Card grid (games without tech row). A missing `image` renders a mono "NO PREVIEW" frame. Use `linkCaption` for card footers.
- [ ] **Step 5: Services, Stack, Contact** per mockups 05-07 and the spec motion language: service rows with hover/focus highlight, left accent bar and arrow, `tags` badges; Stack: two opposing marquee tracks from `stackMarquee`, alternating solid / outlined (`-webkit-text-stroke`), speed boosted by scroll velocity, then the `stackCategories` matrix; Contact: "LET'S BUILD SOMETHING." reveal, email button wrapped in `Magnetic`, Telegram button, socials list (GitHub, LinkedIn, Telegram, itch.io with the current URLs from `index.tsx`), "RETURN TO TOP ↑". No "RESPONSE < 24H", no relocation line.
- [ ] **Step 6: Run all checks** and the dev-console check from Task 3. Expected: exit 0, clean console.

### Task 5: Boot loader and sound

**Files:**
- Create: `src/lib/boot.ts`, `src/lib/boot.test.ts`, `src/lib/audio/soundState.ts`, `src/lib/audio/soundState.test.ts`, `src/lib/audio/engine.ts`, `src/lib/audio/engine.test.ts`, `src/components/providers/SoundProvider.tsx`, `src/components/chrome/SoundToggle.tsx`, `src/components/boot/BootLoader.tsx`, `src/pages/_document.tsx`
- Modify: `src/components/Container.tsx`; Delete: `src/components/Preloader.tsx`

**Interfaces:**
- Produces:
  - `BOOT_KEY = "ap:booted"`
  - `bootProgress(input: { elapsedMs: number; readyCount: number; readyTotal: number; minMs?: number; maxMs?: number }): number` (defaults `minMs = 2200`, `maxMs = 6000`); integer 0-100 = `round(100 * min(elapsed/minMs, readyCount/readyTotal))` clamped, `readyTotal === 0` counts as fully ready, `elapsedMs >= maxMs` returns 100
  - `shouldSkipBoot(storage: Pick<Storage, "getItem"> | undefined): boolean` and `markBooted(storage: Pick<Storage, "setItem"> | undefined): void`; both swallow exceptions
  - `type SoundState = "off" | "on" | "suspended"`, `type SoundEvent = "enable" | "disable" | "hidden" | "visible"`, `nextSoundState(state: SoundState, event: SoundEvent): SoundState`
  - `PAD_CHORDS: readonly (readonly number[])[]` (Hz), `chordAt(step: number): readonly number[]`
  - `type AudioEngine = { supported: boolean; start(): Promise<void>; setEnabled(on: boolean): void; suspend(): void; resume(): void; tick(): void; dispose(): void }`
  - `createAudioEngine(createContext?: () => AudioContext | null): AudioEngine`: never throws; `start()` builds the graph once (idempotent), plays the boot chime then the pad (master gain about -18 dB, ~3s fade in); `setEnabled` fades ~400ms; `tick()` throttled to 80ms
  - `useSound(): { state: SoundState; supported: boolean; enable(): Promise<void>; disable(): void; tick(): void }`
  - `<BootLoader onEnter={(withSound: boolean) => void} readiness={Promise<unknown>[]} />`, root element `id="boot"`

- [ ] **Step 1: Write failing tests.**
  - `boot.test.ts`: elapsed 0 gives 0; `{elapsedMs: 1000, readyCount: 3, readyTotal: 3}` is below 100 (min duration holds); `{elapsedMs: 2200, readyCount: 3, readyTotal: 3}` is 100; `{elapsedMs: 6000, readyCount: 0, readyTotal: 3}` is 100 (hard cap, Review Focus 2); `readyTotal: 0` behaves as ready; `shouldSkipBoot` with a storage whose `getItem` throws returns `false`, and `markBooted` with a throwing `setItem` does not throw (Review Focus 1); `shouldSkipBoot(undefined) === false`
  - `soundState.test.ts`: off+enable gives on; on+disable gives off; on+hidden gives suspended; suspended+visible gives on; off+hidden gives off; off+visible gives off; suspended+disable gives off; on+enable gives on (Review Focus 4)
  - `engine.test.ts`: `createAudioEngine(() => null).supported === false` and its `start()` resolves; a factory that throws gives `supported === false` and `start()` resolves; a fake context whose `resume()` rejects makes `start()` resolve and leaves the engine disabled (Review Focus 3); `chordAt(PAD_CHORDS.length)` equals `chordAt(0)`; all chord frequencies are within `[55, 1760]`
- [ ] **Step 2: Run** `bun test src/lib/boot.test.ts src/lib/audio`. Expected: FAIL.
- [ ] **Step 3: Implement `boot.ts`, `soundState.ts`, `engine.ts`.** Engine: oscillators + gain + lowpass filter + feedback delay; chime = short rising arpeggio; pad = `chordAt(step)` crossfading every ~8s; no audio library. `start()` is guarded by a single in-flight promise so double calls build one graph.
- [ ] **Step 4: Run** the tests. Expected: PASS.
- [ ] **Step 5: `_document.tsx`.** Inline pre-paint script: `try{if(sessionStorage.getItem("ap:booted"))document.documentElement.dataset.boot="skip"}catch(e){}`; CSS `html[data-boot="skip"] #boot{display:none}`; `<noscript><style>#boot{display:none}</style></noscript>`.
- [ ] **Step 6: BootLoader.** Server-rendered overlay; HUD frame draws in; greeting cycles `["Hello","Halo","Bonjour","Ciao","Olà","やあ","Hallå","Guten Tag"]`; truthful `[ OK ]` log lines (fonts, scene, `29 projects` from data); 000-100 counter from `bootProgress` with readiness `[document.fonts.ready, window load]` (Task 6 adds the scene preload); at 100 the gate shows "ENTER WITH SOUND" (focused) / "ENTER SILENT"; click, then `markBooted`, then the existing curved curtain exit, then the hero reveal starts. Lock page scroll while the overlay is up. Reduced motion: fades only.
- [ ] **Step 7: SoundProvider + SoundToggle.** Provider owns one engine and applies `nextSoundState` for clicks and `visibilitychange`. Toggle goes in the Nav `right` slot: `aria-pressed`, label "SOUND ON"/"SOUND OFF", level bars animate only when on; hidden if `!supported`. Ticks on nav hover and tab switch.
- [ ] **Step 8: Run all checks.** In dev: first load shows the boot; reload in the same tab skips it (no flash); "ENTER WITH SOUND" plays, toggle mutes, switching tabs pauses. Expected: all pass.

### Task 6: Hero 3D scene, Spline removal, CSP

**Files:**
- Create: `src/lib/device.ts`, `src/lib/device.test.ts`, `src/components/scene/{HeroScene.tsx,CardsCanvas.tsx,cards.ts}`, `public/assets/hero-poster.webp`
- Modify: `src/components/chapters/Identity.tsx`, `src/components/boot/BootLoader.tsx` readiness, `vercel.json`, `package.json`
- Delete: `src/components/SplineScene.tsx`, `public/assets/scene.splinecode`, `public/assets/scene-poster.webp`

**Interfaces:**
- Produces:
  - `canRunHeroScene(env: { reducedMotion: boolean; saveData: boolean; webgl: boolean; deviceMemory?: number; hardwareConcurrency?: number }): boolean`
  - `readDeviceEnv(): Parameters<typeof canRunHeroScene>[0]` (browser only)
  - `type CardSpec = { label: string; position: [number, number, number]; rotation: [number, number, number]; tier: "near" | "mid" | "far" }`; `HERO_CARDS: CardSpec[]` (8: FLUTTER, KOTLIN, GO, PYTHON, RUST, TYPESCRIPT, POSTGRESQL, DOCKER); `MOBILE_CARD_LABELS: string[]` (5)
  - `preloadHeroScene(): Promise<unknown>` (imports the CardsCanvas chunk; used by the boot readiness list)
  - `<HeroScene />`: poster `<img src="/assets/hero-poster.webp" alt="" />` when the gate fails or WebGL errors, else the lazy canvas

- [ ] **Step 1: Write failing tests** in `src/lib/device.test.ts`: base env `{reducedMotion:false, saveData:false, webgl:true, deviceMemory:8, hardwareConcurrency:8}` gives `true`; each of `reducedMotion:true`, `saveData:true`, `webgl:false`, `deviceMemory:4`, `hardwareConcurrency:4` gives `false`; `deviceMemory: undefined` with the rest of the base gives `true`.
- [ ] **Step 2: Run** `bun test src/lib/device.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement `device.ts`.** Run the test. Expected: PASS.
- [ ] **Step 4: CardsCanvas (R3F).** Dark glass cards (drei `RoundedBox`, standard material, thin emissive edge), each mark + mono label drawn to a `CanvasTexture` from inline SVG paths (no network, no icon package). drei `Float` idle motion; camera rig lerps toward the pointer; hero scroll progress drives drift-apart and fade; pointer hover lifts a card and brightens its label. No card may sit over the hero text block: verify at 1440x900 and 390x844. `dpr={[1, 1.5]}` desktop, `1` mobile; `MOBILE_CARD_LABELS` below 768px; `frameloop` "never" when off screen (IntersectionObserver) or the tab is hidden.
- [ ] **Step 5: HeroScene + boot readiness.** Gate with `canRunHeroScene(readDeviceEnv())`; mount after boot hands off; error boundary falls back to the poster. Add `preloadHeroScene()` to the BootLoader readiness list when the gate passes.
- [ ] **Step 6: Poster.** Run dev, screenshot the hero canvas area at 1440x900, save as `public/assets/hero-poster.webp` (<= 120 KB).
- [ ] **Step 7: Remove Spline.** Delete the files above, `bun remove @splinetool/react-spline @splinetool/runtime`. In `vercel.json` CSP drop `https://cdn.spline.design`, `https://unpkg.com`, `https://www.gstatic.com`, `https://fonts.gstatic.com` (fonts are self-hosted by `next/font`) and `'wasm-unsafe-eval'`; remove `'unsafe-eval'` too unless the production build breaks (say which in the report).
- [ ] **Step 8: Run all checks.** In dev: cards float, follow the cursor, drift on scroll, pause off screen; emulated reduced motion shows the poster. Expected: all pass.

### Task 7: Cleanup and polish

**Files:**
- Delete: `src/components/Footer.tsx`, `src/styles/Home.module.css`, `src/styles/Container.module.css` (if unused), unused deps (`vanilla-tilt`, `@radix-ui/react-icons` if unused, others reported by a grep)
- Modify: `README.md` (stack line only), any file the checks below flag

- [ ] **Step 1: Remove dead code and deps.** Confirm with `grep -rn "<name>" src` that each removed item has no references.
- [ ] **Step 2: Responsive pass.** `bun run build && python3 -m http.server -d out 4173`; check 390, 768, 1024, 1440 and 1920 widths: no horizontal scroll, no overlap, tap targets >= 44px on mobile.
- [ ] **Step 3: Accessibility pass.** Keyboard through nav, menu, tabs, accordion, boot gate; visible focus everywhere; emulated reduced motion changes behavior as the spec says.
- [ ] **Step 4: Run all checks.** Expected: all exit 0. Report remaining warnings verbatim.

The lead then runs browser QA and Lighthouse (mobile) on the built site and reports the real numbers.
