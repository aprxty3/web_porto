# Report 01: Portfolio Revamp Design Mockups ("System Console")

## Summary

Static design mockups for Aji Prasetyo's portfolio redesign have been created in [design/portfolio-revamp.pen](../../design/portfolio-revamp.pen) with two pages (**Desktop** at `1440px` and **Mobile** at `390px`) and exported as 12 individual PNGs in `design/exports/`.

- **Visual direction**: System Console — dark obsidian canvas (`#0E0C14`), elevated technical surfaces (`#16131F`), `1px` hairline structural rules (`rgba(236,234,243,0.10)`), single violet accent (`#9B87F5`), `0–2px` radii, `16px` desktop (`10px` mobile) inset viewport frame with corner crosshairs (`+`), edge ruler ticks, faint `12`-column (`4`-column mobile) grid lines, and a persistent HUD telemetry footer (`SYS 01 / 07` .. `SYS 07 / 07`, proportional progress track, `UTC+07:00 · UPTIME 06Y`).
- **Real content & assets**: All copy, counts, roles, projects, services, and links come from `src/data/content.ts` and `src/pages/index.tsx`. Real project screenshots from `public/assets/*.webp` (`960×540`, `16:9`) are embedded directly via relative image fills.
- **Design system**: Built-in `pencil:shadcn.lib.pen` imported as library alias `t` and restyled via document variables (`$bg`, `$surface`, `$line`, `$fg`, `$muted`, `$accent`, inverted light tokens `$bg-inv` / `$fg-inv` / `$muted-inv` / `$line-inv`, and `$font-display` / `$font-mono` / `$font-body`). Every Button (Default `t:VSnC2`, Outline `t:C10zH`), Badge (`t:3IiAS`), Tabs (`t:PbofX`, `t:coMmv`, `t:QY0Ka`), Card (`t:pcGlv`), Accordion/Collapsible (`t:pfIN1`, `t:spbsy`), and Separator (`t:D24KC`) is an instance of the imported shadcn library.
- **Boundaries respected**: No changes were made to `src/`, `public/`, `package.json`, or any config file; no packages were installed; nothing was committed or pushed.

---

## Frames & Exports

### Desktop Page (`1440px` wide, 12 columns, `48px` side margins)

| # | Frame Name | Size (px) | Export File | Highlights & Components Used |
|---|---|---|---|---|
| 01 | `01 - IDENTITY` | `1440 × 900` | `design/exports/desktop-01-identity.png` | Hero with `HELLO, I'M`, `158px` `AJI PRASETYO.` + accent period, tagline, 5 shadcn Outline Badges (`FLUTTER`, `KOTLIN`, `GO`, `PYTHON`, `RUST`), shadcn Default + Outline CTA buttons (`SEE THE WORK ↓`, `GET IN TOUCH`), 7 floating dark-glass 3D placeholder cards (`KOTLIN`, `FLUTTER`, `GO`, `RUST`, `DOCKER`, `PYTHON`, `POSTGRES`) at varied Z-depth/blur/rotation, and labeled `R3F SCENE: cards drift, parallax on cursor` caption. |
| 02 | `02 - DISCIPLINE` | `1440 × 900` | `design/exports/desktop-02-discipline.png` | Inverted light chapter (`#ECEAF3` bg, `#0E0C14` fg). Top-left `"Mobile to metal. Shipping since 2020."`, right discipline readout (`MOBILE`, `BACKEND`, `AI INFRA`) with accent squares and shadcn Separators, monumental `210px` `ENGINEER.`, full about paragraph from `index.tsx`, and 3-column `aboutStats` HUD readouts (`6+`, `29`, `10`). |
| 03 | `03 - EXPERIENCE` | `1440 × 1040` | `design/exports/desktop-03-experience.png` | `112px` `EXPERIENCE.` heading + subtitle. 5-column log table (`PERIOD / COMPANY / ROLE / STACK / DETAIL`) showing the first 4 roles from `content.ts` built with shadcn Accordion/Collapsible (`t:pfIN1` / `t:spbsy`) and Badges (`t:3IiAS`), with row 2 (`PT. Digital Sekuriti Indonesia — Back End & AI Engineer`) shown expanded with its full description, followed by shadcn Outline button `SHOW ALL (13)`. |
| 04 | `04 - SELECTED WORK` | `1440 × 2360` | `design/exports/desktop-04-work.png` | `SELECTED WORK.` heading, intro, shadcn Tabs (`WORK 15` / `PERSONAL & OPEN SOURCE 12` / `GAMES 02`), numbered index strip (`01 DEXTER` .. `06 CALLINK FLUTTER`), two alternating featured blocks (**Dexter** with `FIG. 01 — Dexter` right, **Torcons** with `FIG. 02 — Torcons` left, each with real `960×540` screenshots, dimension labels, metadata grid, description, and `VIEW PROJECT →`), and a compact 3-column shadcn Card (`t:pcGlv`) grid (**Valgonic**, **AICare Marketplace API**, **Callink (Kotlin Compose)**) plus `SHOW ALL WORK (15)`. |
| 05 | `05 - SERVICES` | `1440 × 1140` | `design/exports/desktop-05-services.png` | `WHAT I DO.` heading + real subtitle from `index.tsx`. All 7 real rows from `services` (`01` Mobile Development through `07` Godot Development) with descriptions, shadcn mono Badges, and arrows. Row `02` (`Backend Development`) demonstrates the hover state (`#16131F` row highlight, `2px` `#9B87F5` left bar, accent index/arrow, `STATE // HOVER ACTIVE`). |
| 06 | `06 - STACK` | `1440 × 860` | `design/exports/desktop-06-stack.png` | `06 // DAILY DRIVERS` label, two full-bleed opposing marquee tracks (`104px` display type alternating solid and hollow outlined tech names: `FLUTTER / KOTLIN / GO / PYTHON / RUST / PYTORCH` and `APPLE MLX / POSTGRESQL / REDIS / DOCKER / FASTAPI / NEXT.JS`), plus a 4-column categorized stack telemetry matrix below (`MOBILE`, `BACKEND`, `AI INFRASTRUCTURE`, `DATA & RUNTIME`). |
| 07 | `07 - CONTACT` | `1440 × 900` | `design/exports/desktop-07-footer.png` | Monumental `132px` `LET'S BUILD SOMETHING.` with accent period, availability pitch, primary email button (`D.AJIPRASETYO43@GMAIL.COM →`), secondary Telegram outline button (`TELEGRAM @APRXTY`), structured mono socials list (`01 GITHUB`, `02 LINKEDIN`, `03 TELEGRAM`, `04 ITCH.IO`) with shadcn Separators, colophon (`RETURN TO TOP ↑`), and full-progress HUD bar (`SYS 07 / 07 - CONTACT`). |

### Mobile Page (`390px` wide, 4 columns, `24px` side margins, collapsed `AP.` + `MENU` nav)

| # | Frame Name | Size (px) | Export File | Highlights |
|---|---|---|---|---|
| 01 | `Mobile 01 - IDENTITY` | `390 × 844` | `design/exports/mobile-01-identity.png` | Collapsed `AP.` + `MENU` nav, 4-card floating 3D placeholder cluster (`KOTLIN`, `FLUTTER`, `RUST`, `GO`) with `R3F SCENE` caption, `64px` `AJI PRASETYO.`, 5 stack badges, full-width stacked CTA buttons (`44px+` tap targets), compact HUD bar. |
| 02 | `Mobile 02 - DISCIPLINE` | `390 × 960` | `design/exports/mobile-02-discipline.png` | Inverted `#ECEAF3` light chapter with collapsed light nav, lead statement, `64px` `ENGINEER.`, 3 discipline rows, full about paragraph, and 3-column compact HUD stats (`6+`, `29`, `10`). |
| 03 | `Mobile 03 - SELECTED WORK` | `390 × 1040` | `design/exports/mobile-03-work.png` | `48px` `SELECTED WORK.`, full-width shadcn Tabs (`WORK 15` / `OSS 12` / `GAMES 02`), `FIG. 01 — Dexter` framed `16:9` screenshot with `960×540` label, `01 / 15`, `DEXTER`, metadata grid, description, full-width `VIEW PROJECT →`. |
| 04 | `Mobile 04 - SERVICES` | `390 × 1280` | `design/exports/mobile-04-services.png` | `48px` `WHAT I DO.`, all 7 service rows stacked cleanly with descriptions and mono tags, row `02 Backend Development` in active/hover highlight. |
| 05 | `Mobile 05 - FOOTER` | `390 × 844` | `design/exports/mobile-05-footer.png` | `52px` `LET'S BUILD SOMETHING.`, availability status, full-width email + Telegram buttons, 4 stacked mono social rows (`GITHUB`, `LINKEDIN`, `TELEGRAM`, `ITCH.IO`), colophon, and full-progress HUD bar. |

---

## Decisions Taken Beyond the Brief

1. **Exact real counts computed from `src/data/content.ts`**:
   - `aboutStats` values reflect the actual 2026 data: `6+` years of experience (since `2020`), `29` projects handled (`15` work + `12` personal/OSS + `2` games), and `10` unique companies worked with.
   - Experience button reads `SHOW ALL (13)` (exact `experiences.length`).
   - Selected Work counters use `01 / 15` (Dexter) and `03 / 15` (Torcons) to stay consistent with `workProjects.length === 15` and the numbered index strip (`01 DEXTER`, `02 VALGONIC`, `03 TORCONS`, ...). The brief used `01 / 12` as an illustrative placeholder.
2. **Non-duplicative 3-column archive grid in Selected Work**: Because Dexter (`01`) and Torcons (`03`) are featured in the large alternating blocks, the compact 3-column shadcn Card grid showcases the next three work entries (`02 Valgonic`, `04 AICare Marketplace API`, `05 Callink (Kotlin Compose)`) using their real screenshots (`valgonic_dashboard.webp`, `aicare_marketplace_api.webp`, `callink_kotlin.webp`), demonstrating both public-link and closed-source card states without repeating featured items.
3. **Expanded Accordion state in Experience**: To demonstrate the shadcn Accordion/Collapsible component in context, row `02` (`PT. Digital Sekuriti Indonesia — Back End & AI Engineer`) is shown expanded with its full real description from `content.ts`, while rows `01`, `03`, and `04` remain collapsed.
4. **8px-aligned 12-column grid geometry**: With `48px` side margins inside `1440px`, the content area is `1344px`, dividing cleanly into 12 exact `112px` column modules (`14 × 8px`), so every vertical hairline falls on the `8px` grid.
5. **Stack Matrix below the Marquee**: Added a 4-column categorized telemetry matrix (`MOBILE`, `BACKEND`, `AI INFRASTRUCTURE`, `DATA & RUNTIME`) below the two marquee tracks in `06 - STACK` so the full real toolchain (including `pgvector`, `RabbitMQ`, `NATS`, `Apple MLX`, `GGUF`, `Godot 4`) is scannable at a glance without waiting for marquee animation.
6. **Secondary Telegram action & relocation/timezone telemetry in Footer**: Paired the primary email CTA (`D.AJIPRASETYO43@GMAIL.COM →`) with an outline Telegram button (`TELEGRAM @APRXTY`) and a concise `BASE // INDONESIA (UTC+07:00) · REMOTE WORLDWIDE / GERMANY RELOCATION READY` line reflecting Aji's current Make it in Munich participation.
7. **Export scale**: Exported 11 frames at `2x` retina scale for crisp `11px` mono inspection, and the tall `1440 × 2360` `04 - SELECTED WORK` frame at `1x` (`1440 × 2360`) to keep file size reasonable while remaining sharp.

---

## Limitations & Tooling Constraints

1. **`Clash Grotesk` display font in `pen.dev`**:
   - `pen.dev` validates `fontFamily` strictly against Google Fonts and flags `Clash Grotesk` (a Fontshare / self-hosted font) as invalid, falling back to system sans-serif.
   - **Mitigation**: Defined `$font-display` as **`Space Grotesk`** (the closest geometric neo-grotesk in Google Fonts, weight `600`/`700`, `-0.03em` tracking) so all mockups render cleanly with zero font warnings. During Next.js implementation, bind the display token directly to the existing `public/fonts/ClashGrotesk-Variable.woff2`.
2. **Outlined marquee text (`-webkit-text-stroke`) in `pen.dev`**:
   - `pen.dev`'s canvas text renderer ignores `stroke` on `text` nodes (setting transparent fill + stroke made the outlined marquee words invisible on the first export pass).
   - **Mitigation**: Simulated crisp hollow outlined glyphs (`KOTLIN`, `PYTHON`, `PYTORCH`, `APPLE MLX`, `REDIS`, `FASTAPI`) by setting `$bg` fill with an 8-direction `0`-blur outer shadow ring (`#ECEAF399`, `1.5px` offset). In CSS implementation, replace with `color: transparent; -webkit-text-stroke: 1.5px rgba(236, 234, 243, 0.48);`.
3. **True 3D perspective on floating hero cards**:
   - `.pen` nodes support 2D rotation, opacity, Gaussian blur, and backdrop blur, not 3D perspective projection matrices.
   - **Mitigation**: Represented the R3F scene with 3 distinct depth tiers (size, opacity, blur radius, and `Z` depth telemetry tags) and minimal geometric SVG vector tech marks, explicitly annotated with `"R3F SCENE: cards drift, parallax on cursor"`.
4. **`pen interactive` execution mode**:
   - Rather than invoking `pen --prompt` (which delegates to an autonomous sub-agent), every frame was authored directly via `pen interactive` headless (`execute`, `import_library`, `SetVariables`, `Export`, `save`) and visually verified by opening every exported PNG. This guaranteed 100% real data, exact token adherence, proper shadcn `ref` component usage, and zero unintended clipping.
5. **Minor shadcn library console warnings**:
   - Importing `pencil:shadcn.lib.pen` emits three internal library-level validation logs (`Invalid properties: /textGrowth`) and `fill_container` slot notices when replacing slots on `t:pfIN1` / `t:pcGlv`. None affected layout or rendered output (verified via `ctx.problems` checks and visual inspection of all 12 PNGs).
