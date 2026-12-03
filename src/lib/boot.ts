export const BOOT_KEY = "ap:booted";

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

export function shouldSkipBoot(
  storage: Pick<Storage, "getItem"> | undefined,
): boolean {
  if (!storage) return false;
  try {
    return Boolean(storage.getItem(BOOT_KEY));
  } catch {
    return false;
  }
}

export function markBooted(
  storage: Pick<Storage, "setItem"> | undefined,
): void {
  if (!storage) return;
  try {
    storage.setItem(BOOT_KEY, "1");
  } catch {
    // Storage access can throw in restricted browser modes; skip persistence cleanly.
  }
}
