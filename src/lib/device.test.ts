import { describe, expect, test } from "bun:test";
import { canRunHeroScene, type DeviceEnv } from "./device";

const BASE_ENV: DeviceEnv = {
  reducedMotion: false,
  saveData: false,
  webgl: true,
  deviceMemory: 8,
  hardwareConcurrency: 8,
};

describe("canRunHeroScene", () => {
  test("returns true for a capable desktop/mobile device without motion or data constraints", () => {
    expect(canRunHeroScene(BASE_ENV)).toBe(true);
  });

  test("returns false when reducedMotion is enabled", () => {
    expect(canRunHeroScene({ ...BASE_ENV, reducedMotion: true })).toBe(false);
  });

  test("returns false when saveData is enabled", () => {
    expect(canRunHeroScene({ ...BASE_ENV, saveData: true })).toBe(false);
  });

  test("returns false when WebGL is unavailable", () => {
    expect(canRunHeroScene({ ...BASE_ENV, webgl: false })).toBe(false);
  });

  test("returns false when deviceMemory is 2 GB or lower", () => {
    expect(canRunHeroScene({ ...BASE_ENV, deviceMemory: 2 })).toBe(false);
    expect(canRunHeroScene({ ...BASE_ENV, deviceMemory: 1 })).toBe(false);
  });

  test("returns false when hardwareConcurrency is 2 cores or fewer", () => {
    expect(canRunHeroScene({ ...BASE_ENV, hardwareConcurrency: 2 })).toBe(false);
  });

  // Regression: iPhone Safari reports 4 cores and no deviceMemory, and must get the live scene.
  test("allows an iPhone-like environment (4 cores, no deviceMemory)", () => {
    expect(
      canRunHeroScene({ ...BASE_ENV, deviceMemory: undefined, hardwareConcurrency: 4 }),
    ).toBe(true);
    expect(canRunHeroScene({ ...BASE_ENV, deviceMemory: 4 })).toBe(true);
  });
});
