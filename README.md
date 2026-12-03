## Getting Started

### Prerequisites
- [Bun](https://bun.sh) (version pinned in `package.json` `packageManager`)
- git

## Installation

```bash
git clone https://github.com/aprxty3/web_porto.git
cd web_porto
bun install
bun run dev
```

Open `http://localhost:3000`.

## Checks

```bash
bun run lint
bun run type-check
bun run build   # static export to ./out
```

## Content

All site content (experience, projects, games, services) lives in `src/data/content.ts`.

## Deploy

Hosted on Vercel; see `vercel.json` for the install/build commands and response headers.
