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
