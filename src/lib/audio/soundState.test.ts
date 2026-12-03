import { describe, expect, test } from "bun:test";
import { nextSoundState } from "./soundState";

describe("nextSoundState", () => {
  test("handles enable, disable, hidden, and visible transitions", () => {
    expect(nextSoundState("off", "enable")).toBe("on");
    expect(nextSoundState("on", "disable")).toBe("off");
    expect(nextSoundState("on", "hidden")).toBe("suspended");
    expect(nextSoundState("suspended", "visible")).toBe("on");
    expect(nextSoundState("off", "hidden")).toBe("off");
    expect(nextSoundState("off", "visible")).toBe("off");
    expect(nextSoundState("suspended", "disable")).toBe("off");
    expect(nextSoundState("on", "enable")).toBe("on");
  });

  test("handles remaining edge transitions cleanly", () => {
    expect(nextSoundState("off", "disable")).toBe("off");
    expect(nextSoundState("on", "visible")).toBe("on");
    expect(nextSoundState("suspended", "hidden")).toBe("suspended");
    expect(nextSoundState("suspended", "enable")).toBe("on");
  });
});
