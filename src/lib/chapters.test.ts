import { describe, expect, test } from "bun:test";
import {
  CHAPTERS,
  activeChapterIndex,
  formatChapter,
} from "./chapters";

describe("chapters", () => {
  test("defines the seven portfolio chapters in order", () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual([
      "identity",
      "discipline",
      "experience",
      "work",
      "services",
      "stack",
      "contact",
    ]);
    expect(CHAPTERS.map((c) => c.label)).toEqual([
      "IDENTITY",
      "DISCIPLINE",
      "EXPERIENCE",
      "SELECTED WORK",
      "SERVICES",
      "STACK",
      "CONTACT",
    ]);
  });

  test("activeChapterIndex picks the last chapter at or above the 40% trigger line", () => {
    const tops = [0, 900, 1800];
    const viewport = 900;

    expect(activeChapterIndex(tops, 0, viewport)).toBe(0);
    expect(activeChapterIndex(tops, 600, viewport)).toBe(1);
    expect(activeChapterIndex(tops, 5000, viewport)).toBe(2);
    expect(activeChapterIndex(tops, -50, viewport)).toBe(0);
  });

  test("activeChapterIndex handles empty tops safely", () => {
    expect(activeChapterIndex([], 0, 900)).toBe(0);
  });

  test("formatChapter formats zero-padded index and clamps out-of-range values", () => {
    expect(formatChapter(0)).toBe("SYS 01 / 07 - IDENTITY");
    expect(formatChapter(3)).toBe("SYS 04 / 07 - SELECTED WORK");
    expect(formatChapter(99)).toBe("SYS 07 / 07 - CONTACT");
    expect(formatChapter(-5)).toBe("SYS 01 / 07 - IDENTITY");
  });
});
