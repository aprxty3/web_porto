export const CHAPTERS = [
  { id: "identity", label: "IDENTITY" },
  { id: "discipline", label: "DISCIPLINE" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "work", label: "SELECTED WORK" },
  { id: "services", label: "SERVICES" },
  { id: "stack", label: "STACK" },
  { id: "contact", label: "CONTACT" },
] as const;

export type Chapter = (typeof CHAPTERS)[number];
export type ChapterId = Chapter["id"];

export function activeChapterIndex(
  tops: readonly number[],
  scrollY: number,
  viewportHeight: number,
): number {
  if (tops.length === 0) {
    return 0;
  }

  const triggerY = scrollY + viewportHeight * 0.4;
  let active = 0;

  for (let i = 0; i < tops.length; i += 1) {
    const top = tops[i];
    if (top !== undefined && top <= triggerY) {
      active = i;
    }
  }

  return Math.max(0, Math.min(tops.length - 1, active));
}

export function formatChapter(index: number): string {
  const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, Math.trunc(index)));
  const chapter = CHAPTERS[clamped]!;
  const current = String(clamped + 1).padStart(2, "0");
  const total = String(CHAPTERS.length).padStart(2, "0");

  return `SYS ${current} / ${total} - ${chapter.label}`;
}
