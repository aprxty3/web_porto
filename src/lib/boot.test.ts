import { describe, expect, test } from "bun:test";
import { bootProgress, shouldSkipBoot } from "./boot";

describe("boot helpers", () => {
  test("bootProgress enforces minimum duration, readiness gating, and hard cap", () => {
    expect(
      bootProgress({ elapsedMs: 0, readyCount: 0, readyTotal: 3 }),
    ).toBe(0);
    expect(
      bootProgress({ elapsedMs: 0, readyCount: 3, readyTotal: 3 }),
    ).toBe(0);
    expect(
      bootProgress({ elapsedMs: 1000, readyCount: 3, readyTotal: 3 }),
    ).toBeLessThan(100);
    expect(
      bootProgress({ elapsedMs: 2200, readyCount: 3, readyTotal: 3 }),
    ).toBe(100);
    expect(
      bootProgress({ elapsedMs: 2200, readyCount: 1, readyTotal: 3 }),
    ).toBeLessThan(100);
    expect(
      bootProgress({ elapsedMs: 6000, readyCount: 0, readyTotal: 3 }),
    ).toBe(100);
    expect(
      bootProgress({ elapsedMs: 7500, readyCount: 0, readyTotal: 3 }),
    ).toBe(100);
  });

  test("bootProgress treats readyTotal === 0 as fully ready", () => {
    expect(
      bootProgress({ elapsedMs: 1100, readyCount: 0, readyTotal: 0 }),
    ).toBe(50);
    expect(
      bootProgress({ elapsedMs: 2200, readyCount: 0, readyTotal: 0 }),
    ).toBe(100);
  });

  test("bootProgress clamps negative elapsed time and supports custom bounds", () => {
    expect(
      bootProgress({ elapsedMs: -500, readyCount: 2, readyTotal: 2 }),
    ).toBe(0);
    expect(
      bootProgress({
        elapsedMs: 1000,
        readyCount: 2,
        readyTotal: 2,
        minMs: 1000,
        maxMs: 4000,
      }),
    ).toBe(100);
    expect(
      bootProgress({
        elapsedMs: 4000,
        readyCount: 0,
        readyTotal: 2,
        minMs: 1000,
        maxMs: 4000,
      }),
    ).toBe(100);
  });
  test("shouldSkipBoot shows the boot on fresh loads and reloads", () => {
    expect(shouldSkipBoot({ bootedThisTab: false, bootedEarlier: false, navigationType: "navigate" })).toBe(false);
    expect(shouldSkipBoot({ bootedThisTab: false, bootedEarlier: true, navigationType: "reload" })).toBe(false);
    expect(shouldSkipBoot({ bootedThisTab: false, bootedEarlier: true, navigationType: "navigate" })).toBe(false);
  });

  test("shouldSkipBoot skips when returning inside the site", () => {
    // Client-side navigation back from /projects keeps the JS module alive.
    expect(shouldSkipBoot({ bootedThisTab: true, bootedEarlier: false, navigationType: "navigate" })).toBe(true);
    // Browser back/forward after the boot already ran in this tab.
    expect(shouldSkipBoot({ bootedThisTab: false, bootedEarlier: true, navigationType: "back_forward" })).toBe(true);
    // Back/forward without an earlier boot (e.g. landed on /projects first) still boots.
    expect(shouldSkipBoot({ bootedThisTab: false, bootedEarlier: false, navigationType: "back_forward" })).toBe(false);
  });
});
