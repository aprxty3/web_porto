import { describe, expect, test } from "bun:test";
import { SCRAMBLE_GLYPHS, scrambleFrame } from "@/lib/scramble";

describe("scrambleFrame", () => {
  test("returns target verbatim at progress 1", () => {
    expect(scrambleFrame("SYS 01", 1, () => 0)).toBe("SYS 01");
  });

  test("reveals proportional prefix and scrambles remaining characters from SCRAMBLE_GLYPHS", () => {
    const out = scrambleFrame("ABCD", 0.5, () => 0);
    expect(out.startsWith("AB")).toBe(true);
    expect(out).toHaveLength(4);
    expect(SCRAMBLE_GLYPHS.includes(out[2] ?? "")).toBe(true);
    expect(SCRAMBLE_GLYPHS.includes(out[3] ?? "")).toBe(true);
  });

  test("preserves spaces at every progress", () => {
    expect(scrambleFrame("A B", 0, () => 0)[1]).toBe(" ");
    expect(scrambleFrame("SYS 01 / 07", 0.25, () => 0.5)[3]).toBe(" ");
    expect(scrambleFrame("SYS 01 / 07", 0.25, () => 0.5)[6]).toBe(" ");
    expect(scrambleFrame("SYS 01 / 07", 0.25, () => 0.5)[8]).toBe(" ");
  });

  test("preserves target length and clamps progress outside [0, 1]", () => {
    const target = "SYSTEM CONSOLE";

    const under = scrambleFrame(target, -0.5, () => 0);
    expect(under).toHaveLength(target.length);
    expect(under[6]).toBe(" ");

    const zero = scrambleFrame(target, 0, () => 0);
    expect(under).toBe(zero);

    const over = scrambleFrame(target, 1.8, () => 0);
    expect(over).toBe(target);
    expect(over).toHaveLength(target.length);
  });

  test("handles empty string", () => {
    expect(scrambleFrame("", 0.5, () => 0)).toBe("");
  });
});
