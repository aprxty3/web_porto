export const DEFAULT_BOOT_MIN_MS = 2200;
export const DEFAULT_BOOT_MAX_MS = 6000;

export type BootProgressInput = {
  elapsedMs: number;
  readyCount: number;
  readyTotal: number;
  minMs?: number;
  maxMs?: number;
};

export function bootProgress({
  elapsedMs,
  readyCount,
  readyTotal,
  minMs = DEFAULT_BOOT_MIN_MS,
  maxMs = DEFAULT_BOOT_MAX_MS,
}: BootProgressInput): number {
  if (elapsedMs >= maxMs) {
    return 100;
  }
  if (elapsedMs <= 0) {
    return 0;
  }

  const timeRatio = minMs <= 0 ? 1 : Math.min(1, Math.max(0, elapsedMs / minMs));
  const readyRatio =
    readyTotal <= 0 ? 1 : Math.min(1, Math.max(0, readyCount / readyTotal));

  return Math.max(0, Math.min(100, Math.round(100 * Math.min(timeRatio, readyRatio))));
}

/** sessionStorage key set once the boot has run in this tab. */
export const BOOT_KEY = "ap:booted";

/** Pre-paint inline script in `_document.tsx`; pinned in CSP `script-src` by SHA-256 hash. */
export const BOOT_SKIP_SCRIPT = `try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="back_forward"&&sessionStorage.getItem(${JSON.stringify(BOOT_KEY)}))document.documentElement.dataset.boot="skip"}catch(e){}`;

/**
 * The boot loader is the intro to a visit: it shows on fresh loads and reloads, but not when the
 * visitor comes back to the home page from inside the site (client navigation or browser back).
 */
export function shouldSkipBoot(input: {
  bootedThisTab: boolean;
  bootedEarlier: boolean;
  navigationType: string | undefined;
}): boolean {
  return input.bootedThisTab || (input.bootedEarlier && input.navigationType === "back_forward");
}
