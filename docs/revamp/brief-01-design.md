# Brief 01: portfolio revamp, design mockups in pen.dev

You are the designer on this task. Claude (the lead) will review your output before anything is built.
This brief is **design only**: no app code.

## Goal

Static design mockups for Aji Prasetyo's portfolio redesign, good enough for the owner to approve the
look before it is implemented in the existing Next.js app (Tailwind v4, shadcn/ui, React Three Fiber).

## Inputs

- Real content: `src/data/content.ts` (experiences, workProjects, personalProjects, games, services,
  aboutStats) and the hero/about copy in `src/pages/index.tsx`. Use real data everywhere, never lorem ipsum.
- Project screenshots: `public/assets/*.webp` (e.g. `dexter_dashboard.webp`, `torcons_web.webp`).
- Display font already in the repo: Clash Grotesk (`public/fonts/ClashGrotesk-Variable.woff2`).
- Mood reference (do NOT copy): https://diegogomes.nl/ , screenshots in `design/reference/*.jpg`.

## Direction: "System Console"

The reference is a cinematic brand-film site for a designer: dark ink canvas, giant grotesk headlines,
tiny mono uppercase HUD labels, thin grid lines with corner crosshairs, a chapter counter
("01 / 08 - IDENTITY"), figure frames captioned "FIG. 01" with dimension labels, metadata grids,
a tools marquee, and one inverted light chapter.

Aji is a software engineer (mobile, backend, AI infrastructure), so translate that language into an
engineering console / telemetry readout. Keep the vocabulary, change the voice.

Do not copy: the reference's portrait silhouette or glitch face, its copy, its "DG." logo, its film
timecode wording, its layouts pixel for pixel.

## Tokens

- Colors: bg `#0E0C14`, surface `#16131F`, line `rgba(236,234,243,0.10)`, fg `#ECEAF3`,
  muted `#8D8A9A`, accent `#9B87F5`. One accent only, used sparingly (period after headings,
  active states, status dot, hover). Inverted chapter: bg `#ECEAF3`, fg `#0E0C14`.
- Type: display Clash Grotesk 600, tracking about -0.03em, uppercase for chapter titles
  (hero name ~160px desktop / ~64px mobile, section titles ~112px / ~48px).
  Labels JetBrains Mono 11-12px uppercase, letter-spacing ~0.08em. Body Geist 16-18px.
- Radius 0-4px (sharp, technical). 8px spacing grid. Desktop 1440 wide, 12 columns,
  48px side margins, faint visible column lines.

## Components

Import the built-in shadcn library (`pencil:shadcn.lib.pen`) and use its components, restyled with the
tokens above, instead of drawing your own: Button (default + outline), Badge, Tabs, Card,
Accordion/Collapsible, Separator. Buttons use mono uppercase labels.

## Global chrome (every desktop frame)

- Top nav: "AP." monogram left; WORK / EXPERIENCE / SERVICES / CONTACT in mono; right
  "● AVAILABLE FOR WORK" with an accent dot.
- Viewport frame inset 16px, corner crosshairs (+), faint ruler ticks on the edges.
- Bottom status bar: left chapter counter "SYS 01 / 07 - IDENTITY" (changes per section),
  a thin progress line in the middle, right "UTC+07:00 · UPTIME 06Y" (years since 2020).

## Desktop frames (1440 wide, one frame per section, height as needed)

1. **IDENTITY (hero, 1440x900).** Mono "HELLO, I'M" above a giant "AJI PRASETYO". Line:
   "Software engineer. Mobile, backend, and the infrastructure around AI models." Stack badges
   FLUTTER / KOTLIN / GO / PYTHON / RUST. Buttons "SEE THE WORK ↓" (default) and
   "GET IN TOUCH" (outline). 3D placeholder: 6-8 floating dark glass cards (~120x150, slight
   rotation and perspective, varied depth and blur), each with a simple tech mark and a mono label
   (FLUTTER, KOTLIN, GO, PYTHON, RUST, POSTGRES, DOCKER), scattered around and behind the name.
   Add a small caption on the canvas: "R3F SCENE: cards drift, parallax on cursor".
2. **DISCIPLINE (inverted light chapter, 1440x900).** Giant "ENGINEER." across the frame.
   Top-left "Mobile to metal. Shipping since 2020." Right: discipline list with small accent squares:
   MOBILE (FLUTTER · COMPOSE), BACKEND (GO · PYTHON · RUST), AI INFRA (FINE-TUNING · SERVING).
   The about paragraph from `index.tsx`. Bottom row: aboutStats as HUD readouts (huge value, mono label).
3. **EXPERIENCE (log).** "EXPERIENCE." heading with subtitle. Log rows:
   period (mono) / company / role / stack badges / arrow. Show the first 4 rows, then a
   "SHOW ALL (n)" outline button.
4. **SELECTED WORK.** "SELECTED WORK." with accent period, one-line intro, Tabs
   (WORK / PERSONAL & OPEN SOURCE / GAMES), and a numbered index strip of project titles
   (01 DEXTER, 02 VALGONIC, ...). Then two project blocks, alternating sides (Dexter, Torcons):
   one side a framed screenshot captioned "FIG. 01 - Dexter" with a dimension label; the other side
   "01 / 12", huge title, metadata grid (COMPANY / TYPE / STACK / LINKS), description,
   "VIEW PROJECT →". Then a compact 3-column Card grid showing how the remaining projects look.
5. **SERVICES.** "WHAT I DO." plus numbered rows (01, 02, ...) from `services`, each with description
   and mono tags. Show one row in its hover state (row highlight, accent arrow).
6. **STACK.** "DAILY DRIVERS" label and two marquee rows of tech names, large, alternating
   outlined and solid.
7. **CONTACT / FOOTER.** Giant "LET'S BUILD SOMETHING." with accent period, email button,
   socials (GITHUB / LINKEDIN / TELEGRAM / ITCH.IO) in mono, the HUD status bar.

## Mobile frames (390 wide)

Hero, Discipline, one project block, Services, Footer. Nav collapses to "AP." + "MENU".

## Output

- `design/portfolio-revamp.pen` with two pages: "Desktop" and "Mobile".
- One PNG per frame in `design/exports/` (`desktop-01-identity.png` ... `mobile-05-footer.png`).
- `docs/revamp/report-01-design.md`: the frames and exports you made, decisions you took beyond
  this brief, and anything you could not do.

## How

Use the pen.dev CLI (`pen`, already logged in). Work one section per run so each run stays small,
chaining `--in`/`--out` on the same file, for example:

```
pen --repo . --library pencil:shadcn.lib.pen --in design/portfolio-revamp.pen \
    --out design/portfolio-revamp.pen --prompt-file design/reference/ref-1-hero.jpg \
    --export design/exports/desktop-01-identity.png --prompt "<section brief>"
```

(The first run has no `--in`.) Run `pen --help` and `pen interactive --help` first. After each run,
open the exported PNG and check it against this brief; redo the section if it is off.

## Boundaries

- Do not edit `src/`, `public/`, `package.json`, or any config. Do not install packages.
- Do not commit or push. Never commit `design/reference/` (screenshots of someone else's site).

## Quality bar

No emoji or icon glyphs as decoration, no lorem ipsum, no gradient text, no rounded bubbly cards,
one accent color only, readable contrast everywhere, 3D placeholders clearly labeled.
