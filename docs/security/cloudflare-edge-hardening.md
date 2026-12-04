# Cloudflare Edge Security Runbook (`aprxty.site`)

## Why Live Cloudflare Settings Were Not Modified Automatically

1. **Hosting architecture:** `web_porto` builds as a static Next.js export (`output: "export"` in `next.config.js`) and is currently linked to Vercel (`.vercel/project.json`, `vercel.json`).
2. **Wrangler CLI OAuth scope:** Local `wrangler whoami` only has `zone (read)` (no DNS, SSL/TLS, WAF, or Zone Settings write scopes), and `wrangler` does not expose zone WAF/SSL/DNS mutations.
3. **Audit policy:** Automated security audits do not probe live endpoints (`https://aprxty.site`) or mutate production control planes without explicit authorization.

---

## In-Repo Security Parity (Already Configured)

- **`vercel.json`:** Enforces `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, expanded `Permissions-Policy` (preserving motion sensors used by `CardsCanvas.tsx` `deviceorientation`), `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy`, and `X-Permitted-Cross-Domain-Policies: none`.
- **`public/_headers` & `public/_redirects`:** Automatically copied into `./out/` on `bun run build`, giving full Cloudflare Pages header and 308 redirect parity if deployed to Cloudflare Pages.
- **`public/.well-known/security.txt`:** RFC 9116 vulnerability disclosure metadata.

### Deploying Static Export to Cloudflare Pages (Optional)

```bash
bun run build
wrangler pages deploy out --project-name web-porto
```

---

## Cloudflare Dashboard Hardening Checklist for `aprxty.site`

Apply these settings in the Cloudflare Dashboard if `aprxty.site` uses Cloudflare DNS / Orange-Cloud Proxy:

1. **SSL/TLS**
   - Encryption mode: **Full (strict)** (never `Flexible` or `Full`).
   - Edge Certificates → **Always Use HTTPS**: **On**.
   - **Minimum TLS Version**: **TLS 1.2** (with **TLS 1.3** **On**).
   - **Automatic HTTPS Rewrites**: **On**.
2. **DNS & Email Spoofing Protection**
   - Enable **DNSSEC** on the `aprxty.site` zone and add the DS record at your registrar.
   - If `aprxty.site` does not send email, publish deny-all records to block domain spoofing:
     - `TXT @ "v=spf1 -all"`
     - `TXT *._domainkey "v=DKIM1; p="`
     - `TXT _dmarc "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s"`
3. **WAF, Bots & Edge Rules (Free Tier)**
   - **Security → Bots → Bot Fight Mode**: **On**.
   - **Security → Settings → Browser Integrity Check**: **On**.
   - Ensure **Cloudflare Managed Free Ruleset** is enabled under WAF Managed Rules.
   - Add a **Custom WAF Rule** (`Block common probe paths`) to **Block**:
     - `(http.request.uri.path contains "/.env") or (http.request.uri.path contains "/.git") or (http.request.uri.path eq "/wp-login.php") or (http.request.uri.path eq "/xmlrpc.php")`
   - Add a **Free Rate Limiting Rule** for burst scraping/abuse (e.g., > 60 requests / 10s per IP → Block/Managed Challenge).
4. **Critical CSP & Next.js Compatibility Gotchas (If Proxied)**
   - **Disable Email Address Obfuscation** (Scrape Shield → Email Address Obfuscation → **Off**): Cloudflare injects an inline `/cdn-cgi/scripts/.../email-decode.min.js` script that can violate `Content-Security-Policy` or cause React hydration mismatches on `mailto:d.ajiprasetyo43@gmail.com`.
   - **Disable Rocket Loader** (Speed → Optimization → Rocket Loader → **Off**): rewriting `<script>` tags conflicts with Next.js static bundles and CSP.
   - **Disable auto-injected Cloudflare Web Analytics** if proxied (or explicitly add `https://static.cloudflareinsights.com` to `script-src` and `https://cloudflareinsights.com` to `connect-src` in `vercel.json` and `public/_headers` before enabling it).
