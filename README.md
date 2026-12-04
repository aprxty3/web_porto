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
bun test
bun run lint
bun run type-check
bun run build   # static export to ./out (webpack, zero inline chunk scripts)
```

## Pages

- `/` home: identity hero (3D cards), about, latest experience, selected work, services, stack, contact.
- `/projects` full project archive with Work, Personal & Open Source and Games tabs (`#work`, `#personal`, `#games`).
- `/experience` full experience log.

`/experiences` and `/project` redirect (308) to the pages above (`vercel.json` and `public/_redirects`).

## Security

- **Response headers & strict CSP:** `vercel.json` (mirrored in `public/_headers` and `public/_redirects` for Cloudflare Pages parity) enforces HSTS preload, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Permitted-Cross-Domain-Policies`, `Permissions-Policy`, and a hash-pinned `Content-Security-Policy` (`script-src 'self' 'sha256-...'` without `'unsafe-inline'`, using `BOOT_SKIP_SCRIPT` from `src/lib/boot.ts`).
- **Disclosure:** RFC 9116 metadata is served at `public/.well-known/security.txt`.
- **Regression tests:** `src/lib/security.test.ts` verifies `https:` links, header/CSP parity, and that `out/*.html` contains only CSP-allowlisted inline scripts.
- **Edge & DNS protections (`aprxty.site`):** Vercel Firewall blocks common scanner probes and mutating HTTP methods, rate-limits IP bursts, and logs bots; `aprxty.site` DNS includes `SPF`, `DKIM`, and `DMARC` (`p=reject`) anti-spoofing records. See `docs/security/cloudflare-edge-hardening.md` if migrating to Cloudflare Pages/Proxy.

## Content

All site content (experience, projects, games, services, stack) lives in `src/data/content.ts`.

- Experience: one entry per role, newest first. Consecutive roles at the same company are shown
  as one log entry (`src/lib/experience.ts`). Internships are listed but not counted in
  "years of experience".
- Project links show the hostname, except store and GitHub links, which show their label
  (`linkText` in `src/lib/projects.ts`).
- Replacing an image under `public/assets/` needs a new file name: `/assets/*` is cached for 7 days.

## Stack

Next.js 16 (Pages Router, static export), React 19, Tailwind CSS v4, shadcn/ui, Motion, Lenis, React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`), ascii-reveal, and Web Audio API.

Design and the owner's later revisions: `docs/superpowers/specs/2026-12-03-portfolio-revamp-design.md`.

## Deploy

Hosted on Vercel; see `vercel.json` for the install/build commands and response headers. Cloudflare Pages parity files (`public/_headers`, `public/_redirects`) are exported into `./out` on `bun run build`.
