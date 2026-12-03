# Portfolio revamp: "System Console" design

Date: 2026-12-03. Owner: Aji Prasetyo. Lead: Claude. Builder: Antigravity (`agy`).

## Intent

Rebuild the home page of aprxty.site as an interactive, cinematic portfolio in the spirit of
https://diegogomes.nl/ (dark canvas, huge grotesk type, mono HUD labels, grid lines, chapter
counter, figure frames, 3D, sound), translated into the voice of a software engineer: a
"system console". The owner wants it as interactive, responsive, intuitive and smooth as possible,
with real animation, an opening sound, and an improved boot loader.

Visual source of truth: the approved mockups in `design/exports/*.png` (pen file
`design/portfolio-revamp.pen`), with the revisions listed below.

## Goals

- Same content as today (from `src/data/content.ts`), presented as seven chapters:
  01 Identity, 02 Discipline, 03 Experience, 04 Selected Work (+ Personal/OSS + Games tabs),
  05 Services, 06 Stack, 07 Contact.
- A React Three Fiber hero scene of floating tech cards that reacts to cursor and scroll.
- Smooth scrolling and scroll-linked animation on every chapter.
- A boot loader that sets the console tone, gates sound behind a click, and hands off cleanly.
- A browser-synthesized opening track and a sound toggle.
- Works and feels good from 360px phones to large desktops.

## Non-goals

App Router migration, case-study detail pages, CMS/blog, i18n, light/dark theme toggle, contact
form backend, analytics changes, a test framework beyond `bun test`.

## Anti-goals (failure even if it "works")

- Looking like a clone of diegogomes.nl: no portrait silhouette or glitch face, none of its copy,
  no "DG." style mark, no film-timecode wording.
- Scrolljacking that traps or slows normal scrolling; pinned sections that the user must "scroll
  through" for long. Sticky elements with scrubbed transforms are fine.
- Audio that plays without an explicit click.
- Invented facts. Every claim on the page must come from `content.ts` or this document.
- A page that is pretty on desktop but slow or janky on a mid-range phone.

## Constraints

- Next.js 16, Pages Router, `output: "export"` (static), Vercel, bun. Stay on this stack.
- Tailwind v4 with shadcn/ui (`components.json` present, `rsc: false`).
- CSP in `vercel.json`: `font-src 'self'`, no third-party script/connect origins except those
  listed. All fonts, textures and assets are bundled locally. No runtime CDN fetches (this rules out
  drei helpers that download presets/fonts from the network, e.g. `Environment preset=...`).
- Keep the existing SEO setup in `Container.tsx` (title, canonical, OG, sitemap).
- Follow the repo's structure: `src/components`, `src/components/ui`, `src/lib`, `src/data`,
  `src/styles`.

## Approaches considered

| Choice | Picked | Alternatives and why not |
|---|---|---|
| Framework | Keep Next.js (owner agreed) | Plain React/Vite: loses static HTML for SEO, redo Vercel/SEO setup for no gain. |
| Animation | `motion` (already installed) + Lenis for smooth scroll | GSAP ScrollTrigger: stronger pinning, but a second animation system; add only if `motion` cannot do a specific effect. |
| 3D | React Three Fiber + drei, replacing Spline (owner asked for three.js/R3F) | Keep Spline: heavy runtime + WASM, hard to make interactive with page state. |
| Opening sound | Hand-written Web Audio synth (owner picked) | Audio file: real song but +1-3 MB and licensing; Tone.js: ~100 kB for what a few nodes can do. |

## Content revisions (owner)

- Hero tagline: "Software (Backend & Mobile) and AI Engineer."
- `experiences`: PT. Digital Sekuriti Indonesia, Apr 2025 - Present: `jobTitle` becomes
  "Software & AI Engineer".
- "AI INFRA" becomes "AI ENGINEERING" (Discipline list, Stack category). Service
  "AI / LLM Infrastructure" becomes "AI Engineering".
- TypeScript added to the hero stack badges, the 3D cards and the Stack chapter.
- Removed unconfirmed claims from the mockup: "RESPONSE < 24H", "REMOTE WORLDWIDE / GERMANY
  RELOCATION READY". Keep "AVAILABLE FOR WORK" (matches existing copy). "RLHF" is replaced by terms
  that exist in `content.ts`.

## Visual system

- Colors: bg `#0E0C14`, surface `#16131F`, line `rgba(236,234,243,0.10)`, fg `#ECEAF3`,
  muted `#8D8A9A`, accent `#9B87F5` (single accent). Inverted chapter: bg `#ECEAF3`, fg `#0E0C14`.
  Map these onto the shadcn CSS variables in `globals.css` (dark only).
- Type: display Clash Grotesk (existing `public/fonts/ClashGrotesk-Variable.woff2`), mono
  JetBrains Mono, body Geist, both via `next/font/google` (self-hosted at build, replaces DM Sans).
  Mockups used Space Grotesk only because pen.dev could not load Clash Grotesk.
- Radius 0-4px, 8px spacing grid, 12 columns desktop / 4 mobile with faint column lines.
- The accent period after headings is a real typographic period in accent color, sized to the
  glyph (the mockup's oversized circle is a mistake).
- Design annotations visible in the mockups ("ROW STATE // EXPANDED", "STATE // HOVER ACTIVE",
  "3-COL SHADCN CARDS", "R3F SCENE ..." captions, "TOOLCHAIN MARQUEE ...") are not shipped.

## Global chrome

- Fixed viewport frame (inset 16px desktop, 10px mobile) with corner crosshairs and ruler ticks.
- Top nav: "AP." mark, WORK / EXPERIENCE / SERVICES / CONTACT, a SOUND ON/OFF toggle with small
  animated level bars, "● AVAILABLE FOR WORK". Active link follows the chapter in view.
  Mobile: "AP." + MENU opening a full-screen shadcn Sheet with large staggered links.
- Bottom status bar: "SYS 0n / 07 - NAME" updating per chapter, a progress line driven by scroll
  progress, "UTC+07:00 · UPTIME 06Y" (years computed from the career start year, as `aboutStats`
  does).
- Custom crosshair cursor with a small mono coordinate readout on fine pointers only; native
  cursor kept on touch and for text inputs/links where it hurts usability.

## Motion language

All animation respects `prefers-reduced-motion` (Lenis off, no parallax or scrubbed transforms,
reveals become short fades, 3D replaced by a static poster).

- Smooth scroll with Lenis; nav anchors scroll through Lenis.
- Headings reveal line by line (masked slide-up) when entering view; mono labels "decode"
  (short scramble to final text).
- Roll hover on buttons and nav links: the label's letters roll to a duplicate copy.
- Discipline chapter: background wipes from dark to light as it enters, back on exit.
- Experience: rows expand with height animation (shadcn Accordion); SHOW ALL reveals the rest
  with a stagger.
- Selected Work: tabs crossfade; the numbered index strip highlights the project block in view and
  scrolls to it on click; screenshots inside FIG frames scale/parallax slightly with scroll.
- Services: hover/focus highlights the row, slides in the accent left bar and arrow.
- Stack: two opposing marquee tracks alternating solid/outlined words
  (`-webkit-text-stroke`); speed reacts to scroll velocity.
- Contact: headline reveal, magnetic hover on the primary email button.

## Hero 3D scene (R3F)

- 8 cards: FLUTTER, KOTLIN, GO, PYTHON, RUST, TYPESCRIPT, POSTGRESQL, DOCKER. Dark glass look,
  thin edge highlight, a simple mark plus a mono label, arranged at varied depths around and behind
  the name without covering the hero text (the mockup's Kotlin card over "HELLO, I'M" is a bug).
- Behavior: idle float, cursor parallax via a lerped camera rig, cards drift apart and fade as the
  hero scrolls away, hover lifts a card and brightens its label.
- Loading: dynamic import with `ssr: false`, started after the boot loader hands off (or idle);
  render loop paused when the canvas is off screen or the tab is hidden; DPR capped at 1.5
  (1 on mobile); mobile shows a reduced set of cards.
- Fallback: static poster image of the scene for reduced motion, `saveData`, or WebGL failure.
- Reuse the readiness checks pattern from `SplineScene.tsx`, then remove Spline
  (`@splinetool/*`, `SplineScene.tsx`, `public/assets/scene.splinecode`, Spline CSP entries).

## Boot loader

Improves the current `Preloader.tsx` (multilingual "Hello" + curved curtain exit).

- Sequence: HUD frame draws in; the greeting cycles through languages including "Halo"; mono boot
  log lines appear (`[ OK ] ...`, truthful lines derived from real data or real readiness, e.g.
  fonts, 3D scene, project count); a 000-100 counter tracks real readiness (fonts ready, 3D chunk
  preloaded) with a minimum duration and a hard cap so it never blocks longer than ~6s.
- Gate at 100: "ENTER WITH SOUND" (primary, focused) and "ENTER SILENT" (outline). This click is the
  user gesture that unlocks audio.
- Exit: the existing curved curtain slide-up; hero reveal starts right after.
- Repeat visits in the same session (sessionStorage) skip the sequence and the gate, sound off;
  the nav toggle still works.
- Page content is server-rendered underneath, so crawlers and no-JS still get the full page.

## Sound (Web Audio, no files)

- "ENTER WITH SOUND": a short boot chime, then an ambient pad (slow, filtered, evolving chords,
  quiet) fading in over ~3s. Mood: calm, technical, not cheesy.
- Toggle fades out/in (~400ms); audio suspends when the tab is hidden and resumes on return.
- Optional very quiet UI ticks (nav hover, tab switch) only while sound is on, throttled.
- Hand-written nodes (oscillators, gain, filter, delay/reverb); no audio library.

## Responsiveness and accessibility

- Breakpoints checked at 390, 768, 1024, 1440 and 1920. No horizontal scroll.
- Semantic sections and headings, skip link, visible focus, keyboard-operable tabs/accordion/menu
  (Radix via shadcn), AA contrast, `aria-hidden` on decorative HUD and 3D.

## Performance targets

- Three/R3F code is a separate lazy chunk, not in the initial bundle.
- Mobile Lighthouse: Performance >= 85, Accessibility >= 95, CLS < 0.05.
- No dropped frames on scroll on a mid-range laptop; 3D stays near 60fps on desktop.

## Verification

- `bun run type-check`, `bun run lint`, `bun run build` pass after every phase.
- Pure logic (readiness/progress math, chapter detection, audio scheduling helpers) gets small
  `bun test` unit tests (built into bun, no new dependency).
- Lead runs browser QA at the widths above, reduced-motion mode, and Lighthouse before sign-off.

## Repo hygiene

- `design/reference/` and `design/review/` are not committed (add to `.gitignore`).
- `design/portfolio-revamp.pen`, `design/exports/` and `docs/` are committed.
- One logical change per commit, Conventional Commits, commits only with the owner's go-ahead.

## Lead's calls (from the builder check)

- **Discipline and Stack data.** Add them to `content.ts` as typed data (`disciplines`,
  `stackCategories`) instead of hard-coding in JSX. Use the mockup lists with "AI ENGINEERING" in
  place of "AI INFRA", TypeScript added, and RLHF removed. Every term was checked against the
  existing `tech` and description text in `content.ts`, so none is invented. "Mobile to metal.
  Shipping since 2020." is approved display copy.
- **Tabs.** WORK shows `workProjects` (two featured blocks plus the Card grid with SHOW ALL),
  PERSONAL & OPEN SOURCE shows `personalProjects` in the same Card grid, and GAMES shows `games` in
  the same Card grid without a tech row. The index strip and featured blocks belong to WORK only.
- **3D poster.** The builder captures a screenshot of the finished scene as webp in the hero phase.
  The hero text, not the poster, is the LCP element.
- **Sound state.** Sound never starts without a click in the current page load. The boot gate or a
  click on the nav toggle creates or resumes the `AudioContext`. When the boot is skipped (repeat
  visit in the session), sound starts off. No persisted sound preference: drop the localStorage
  idea, since the gate already asks once per session.
- **Boot overlay and SSR.** The overlay is part of the server-rendered HTML, so the page never
  flashes before it appears. A tiny inline script in `_document` reads the sessionStorage flag
  before paint and hides the overlay on repeat visits. A `<noscript>` style hides it when JS is off.
  The content stays in the DOM underneath for crawlers.
- **Performance target is a goal, not a hard gate.** To protect it, 3D falls back to the poster on
  low-end devices (`deviceMemory <= 4` or `hardwareConcurrency <= 4`), not only for reduced motion
  or `saveData`. Report the real Lighthouse numbers at the end.
- **Uptime.** "UPTIME 0nY" uses the same career-start computation as `aboutStats`.
- **CSP.** With Spline gone, remove its origins and `'wasm-unsafe-eval'`. Try removing
  `'unsafe-eval'` too, and keep it only if the production build breaks without it.

## Left to the builder

Exact easing curves and durations, card geometry and materials, synth chords and timbre within the
mood above, exact boot log wording (truthful), internal component structure, and whether a small
helper beats a dependency in a given spot.

## Owner revisions after launch (2026-12-03)

These replace the matching rules above.

- No boot gate: the loader enters the site on its own once loading completes. Browsers block audio
  until a user gesture, so the sound starts on the visitor's first click or key press (clicks on
  the sound toggle excepted); after that a mute from the toggle stays muted.
- The boot loader shows on every page load; the per-session skip was removed.
- Tablet (768-1023px): card grids show 4 cards when collapsed (desktop 6); the Personal & Open
  Source tab has the same SHOW ALL / SHOW LESS collapse as Work; featured work blocks sit side by
  side like desktop.
- Stack categories: Mobile, Backend, AI Engineering, Data & DevOps, Web, Game Dev.
- Long descriptions (featured blocks and cards) clamp to 4 lines with an accessible MORE / LESS
  button (`aria-expanded`, `aria-controls`), shown only when the text overflows.
- SHOW LESS keeps its button at the same place on screen instead of leaving the reader below the
  collapsed list (Work, Personal & Open Source, Experience).
- Top nav follows page order with labels matching the sections: ABOUT, EXPERIENCE, PROJECTS,
  SERVICES, CONTACT. The Work chapter is labelled "PROJECTS".
- Work data order equals display order (Dexter, Torcons, Valgonic, ...), so numbering has no gaps.
- Tablet featured blocks use equal, top-aligned columns.
- Boot starts behind a "TAP TO START" screen (Enter works); the tap unlocks audio, then each
  greeting is spoken in its own language (Web Speech API, falls back silently) while boot log lines
  "type" in with key ticks, and the loader enters on its own when done. No sound toggle and no
  continuous music: only the chime, voice, key ticks and a tick on every click.
- Interactivity: desktop hero pins for ~70vh while the name splits apart, copy fades and the 3D
  cards scatter; hovering the project index shows a screenshot that trails the pointer; titles,
  tags and stack items re-decode on hover with a tick; a cursor spotlight reveals a background grid.
- Stack data comes from the owner's repositories; evidence in `docs/revamp/stack-evidence.md`.
- Boot screen (revision 2): no spoken greetings. Before the tap the screen animates on its own
  (greetings cycle, log lines type in, matrix rain on the edges, blinking standby caret); the
  "LET'S START" tap plays the chime and also asks iOS for motion access for the hero tilt.
- Hero on phones and tablets: 8 cards in two rows, steered by device tilt or drag with an idle
  sway, and each card spins with a tick when tapped.
- Projects and Stack decode in through ascii-reveal (terminal preset) as they scroll into view.
- Long sections on small screens (progressive disclosure): the home page shows a selection and
  `/projects` holds the full archive (tabs, hash-addressable). Work shows the two featured
  projects on phones, 4 grid cards on tablets and 6 on desktop, then VIEW ALL PROJECTS.
  Services and Stack show 2 items on phones and 4 on tablets with SHOW ALL; desktop shows all.
- Low-end fallback narrowed to `deviceMemory <= 2` or `hardwareConcurrency <= 2`: iPhone Safari
  reports 4 cores and no memory, and the old `<= 4` rule sent every iPhone to the static poster.
  Phones/tablets that do get the poster now see a two-row mobile poster.
- The boot shows on fresh loads and reloads only; returning to home from /projects (client
  navigation or browser back) skips it, and sound then starts on the first gesture.
- Featured work blocks no longer have a VIEW PROJECT button; the LINKS row already links out.
- Experience follows the same pattern: the home page shows the latest roles (2 on phones, 4 on
  tablet and desktop) and links to `/experience`, which lists all entries.
- Hero on phones/tablets (revision): the 3D scene is a full-bleed backdrop behind the name, like
  desktop. Cards are scattered around and behind the copy, dimmed, and the copy sits in the lower
  part of the screen; the mobile poster matches this layout.
- Hero copy on phones and tablets is vertically centered and raised (bottom padding 20-22svh), so
  the name and CTAs sit in the first viewport on a 375x664 iPhone 13 mini.
- `/experiences` and `/project` redirect (308) to `/experience` and `/projects`.

## Owner revisions (2026-12-04)

- Experience log groups consecutive roles at the same company into one entry: the row shows the
  company, total period, "N ROLES" and every title (latest first); opening it shows a timeline with
  each role's title, dates, type, description and stack.
- Experience adds two internships: Amazon Web Services (IoT Engineer, Oct 2019) and Bank Indonesia
  (Tech Analyst, Jan-Feb 2019). Internships count toward the log, not toward years of experience.
- Mobile job titles are all "Mobile Engineer".
- Counts on the experience log and About metric read in organizations ("12 ORGANIZATIONS"), not
  roles. "VIEW FULL EXPERIENCE" has no count.

