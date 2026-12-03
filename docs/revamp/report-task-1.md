# Task 1 Report: Foundation (deps, tokens, fonts, shadcn, content data)

## Summary of Changes

- **Dependencies (`package.json`, `bun.lock`)**:
  - Installed runtime dependencies: `three@0.187.0`, `@react-three/fiber@9.8.2` (`^9`), `@react-three/drei@10.7.9` (`^10`), `lenis@1.3.30`.
  - Installed dev dependencies: `@types/three@0.187.0`, `@types/bun@1.4.5`.
  - Kept `@splinetool/*` intact until Task 6.
- **shadcn/ui (`src/components/ui/`)**:
  - Added `tabs.tsx`, `badge.tsx`, `accordion.tsx`, `separator.tsx`, and `sheet.tsx` via `bunx shadcn@latest add tabs badge accordion separator sheet --yes` (which also added `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-separator`, `@radix-ui/react-tabs`).
  - Style `default` in `components.json` worked with the CLI, so `components.json` was left unchanged.
  - Updated `src/components/ui/badge.tsx` line 1 to `import type * as React from "react"` to satisfy `@typescript-eslint/consistent-type-imports`.
- **Content data and tests (`src/data/content.ts`, `src/data/content.test.ts`)**:
  - Added failing tests first in `src/data/content.test.ts`, confirmed failure via `bun test src/data`, then implemented updates in `src/data/content.ts`.
  - Added and exported `heroTagline`, `heroStack`, `Discipline`, `disciplines`, `StackCategory`, `stackCategories`, `stackMarquee`, `careerStartYear`, and `yearsActive(now?: Date)`.
  - Updated DSI Apr 2025 experience `jobTitle` to `"Software & AI Engineer"` and renamed service `"AI / LLM Infrastructure"` to `"AI Engineering"`.
  - Added optional `tech?: string[]` to `Experience` (grounded strictly in each entry's own `description`; omitted on `Make it in Munich` where no tech stack applies) and `tags?: string[]` to `Service` (grounded strictly in the content corpus; dropped mockup-only terms such as `"GERMAN MARKET"` and `"ADAPTIVE UI"`).
  - Kept `Service.icon` because the current `src/pages/index.tsx` still renders `<service.icon />` until Task 4.
- **Tokens and fonts (`src/styles/globals.css`, `src/pages/_app.tsx`)**:
  - Rewrote `src/styles/globals.css` with dark-only System Console tokens (`#0E0C14` bg, `#16131F` surface, `rgba(236, 234, 243, 0.1)` line/border/input, `#ECEAF3` fg, `#8D8A9A` muted-foreground, `#9B87F5` primary/ring accent, `#ECEAF3`/`#0E0C14` inverted chapter tokens, `--radius: 2px`), accordion keyframes, and Tailwind v4 `@theme inline` mappings for `font-display`, `font-mono`, and `font-sans`.
  - Updated `src/pages/_app.tsx` to load `Geist` (`--font-body`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, exposed `:root` font variables (so Radix portals in `document.body` inherit them), and dropped `DM_Sans`.
- **TypeScript config (`tsconfig.json`)**:
  - Added `"types": ["bun", "node"]` so TypeScript 6.0 resolves `"bun:test"` declarations during `tsc --noEmit` and type-checked ESLint runs.
- **Repo hygiene (`.gitignore`)**:
  - Added `design/reference/` and `design/review/`.

## Check Output

- **`bun test`** (exit 0):
  - `8 pass, 0 fail, 148 expect() calls` across `src/data/content.test.ts`.
- **`bun run type-check`** (`tsc --noEmit`, exit 0):
  - Clean, no errors.
- **`bun run lint`** (`eslint .`, exit 0):
  - Clean, 0 errors, 0 warnings.
- **`bun run build`** (`next build`, exit 0):
  - Compiled successfully with Turbopack, generated and exported static pages (`/`, `/404`). Verified compiled CSS in `out/_next/static/chunks/*.css` contains non-circular `--font-body`, `--font-jetbrains-mono`, `--font-clash-grotesk`, `--font-mono`, and `--font-display` definitions.

## Notes / Anything Not Done

- No commits were created per worker rules.
- `Service.icon` remains on `Service` for now because the existing `src/pages/index.tsx` still renders it; it can be dropped once `src/pages/index.tsx` is rewritten in Tasks 3-4.
- `bun run build` required network access for `next/font/google` to fetch `Geist` and `JetBrains Mono` at build time (they are bundled into the static output).
