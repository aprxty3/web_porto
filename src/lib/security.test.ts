import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { games, personalProjects, workProjects } from "@/data/content";

const REQUIRED_SECURITY_HEADERS = [
  "Strict-Transport-Security",
  "Content-Security-Policy",
  "X-Content-Type-Options",
  "X-Frame-Options",
  "Referrer-Policy",
  "Permissions-Policy",
  "Cross-Origin-Opener-Policy",
  "Cross-Origin-Resource-Policy",
  "X-Permitted-Cross-Domain-Policies",
] as const;

const REQUIRED_CSP_DIRECTIVES = [
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
] as const;

type VercelHeaderConfig = {
  redirects?: Array<{ source: string; destination: string; permanent?: boolean }>;
  headers?: Array<{
    source: string;
    headers: Array<{ key: string; value: string }>;
  }>;
};

describe("security baseline", () => {
  test("all project and game external links use https", () => {
    const items = [...workProjects, ...personalProjects, ...games];
    for (const item of items) {
      for (const link of item.links) {
        const parsed = new URL(link.href);
        expect(parsed.protocol).toBe("https:");
      }
    }
  });

  test("vercel.json enforces all required security headers and CSP directives", () => {
    const raw = readFileSync(join(process.cwd(), "vercel.json"), "utf8");
    const config = JSON.parse(raw) as VercelHeaderConfig;

    const rootRule = config.headers?.find((rule) => rule.source === "/(.*)");
    expect(rootRule).toBeDefined();

    const headerMap = new Map(
      (rootRule?.headers ?? []).map((h) => [h.key, h.value]),
    );

    for (const key of REQUIRED_SECURITY_HEADERS) {
      expect(headerMap.has(key)).toBe(true);
    }

    const csp = headerMap.get("Content-Security-Policy") ?? "";
    for (const directive of REQUIRED_CSP_DIRECTIVES) {
      expect(csp).toContain(directive);
    }

    // Hero 3D card tilt uses deviceorientation on mobile devices.
    const permissions = headerMap.get("Permissions-Policy") ?? "";
    expect(permissions).not.toContain("gyroscope=()");
    expect(permissions).not.toContain("accelerometer=()");
    expect(permissions).not.toContain("magnetometer=()");
  });

  test("Cloudflare Pages _headers and _redirects mirror vercel.json", () => {
    const headersPath = join(process.cwd(), "public/_headers");
    const redirectsPath = join(process.cwd(), "public/_redirects");
    expect(existsSync(headersPath)).toBe(true);
    expect(existsSync(redirectsPath)).toBe(true);

    const headersText = readFileSync(headersPath, "utf8");
    for (const key of REQUIRED_SECURITY_HEADERS) {
      expect(headersText).toContain(`${key}:`);
    }
    for (const directive of REQUIRED_CSP_DIRECTIVES) {
      expect(headersText).toContain(directive);
    }

    const redirectsText = readFileSync(redirectsPath, "utf8");
    expect(redirectsText).toContain("/experiences /experience 308");
    expect(redirectsText).toContain("/project /projects 308");
  });

  test("RFC 9116 security.txt exists with valid Contact, Canonical, and future Expires", () => {
    const securityTxtPath = join(
      process.cwd(),
      "public/.well-known/security.txt",
    );
    expect(existsSync(securityTxtPath)).toBe(true);

    const content = readFileSync(securityTxtPath, "utf8");
    expect(content).toContain("Contact: mailto:d.ajiprasetyo43@gmail.com");
    expect(content).toContain(
      "Canonical: https://aprxty.site/.well-known/security.txt",
    );

    const expiresMatch = /^Expires:\s*(.+)$/m.exec(content);
    expect(expiresMatch?.[1]).toBeDefined();
    const expiresDate = new Date(expiresMatch![1]!.trim());
    expect(Number.isNaN(expiresDate.getTime())).toBe(false);
    expect(expiresDate.getTime()).toBeGreaterThan(Date.now());
  });
});
