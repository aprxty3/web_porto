export const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_#:";

export function scrambleFrame(
  target: string,
  progress: number,
  rand: () => number = Math.random,
): string {
  const clamped = Number.isFinite(progress)
    ? Math.min(1, Math.max(0, progress))
    : 0;

  if (clamped >= 1 || target.length === 0) {
    return target;
  }

  const revealed = Math.floor(target.length * clamped);
  let out = "";

  for (let i = 0; i < target.length; i++) {
    const ch = target[i] ?? "";
    if (i < revealed || ch === " " || ch === "\n" || ch === "\t") {
      out += ch;
      continue;
    }

    const rawIndex = Math.floor(rand() * SCRAMBLE_GLYPHS.length);
    const glyphIndex = Math.min(
      SCRAMBLE_GLYPHS.length - 1,
      Math.max(0, rawIndex),
    );
    out += SCRAMBLE_GLYPHS[glyphIndex] ?? "X";
  }

  return out;
}
