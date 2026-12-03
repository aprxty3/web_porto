import { describe, expect, test } from "bun:test";
import { GREETINGS, pickVoice, speakGreeting } from "./speech";

const voices = [
  { name: "de-net", lang: "de-DE", localService: false },
  { name: "de-local", lang: "de-DE", localService: true },
  { name: "ja", lang: "ja_JP", localService: false },
  { name: "en", lang: "en-GB", localService: true },
];

describe("speech", () => {
  test("pickVoice prefers an exact, on-device match", () => {
    expect(pickVoice(voices, "de-DE")?.name).toBe("de-local");
  });

  test("pickVoice falls back to the same language and handles underscore tags", () => {
    expect(pickVoice(voices, "ja-JP")?.name).toBe("ja");
    expect(pickVoice(voices, "en-US")?.name).toBe("en");
  });

  test("pickVoice returns null when no voice speaks the language", () => {
    expect(pickVoice(voices, "sv-SE")).toBeNull();
    expect(pickVoice([], "en-US")).toBeNull();
  });

  test("speakGreeting resolves without a speech engine", async () => {
    expect(await speakGreeting(GREETINGS[0]!)).toBeUndefined();
  });

  test("greetings start with Hello and end with Guten Tag", () => {
    expect(GREETINGS[0]?.text).toBe("Hello");
    expect(GREETINGS.at(-1)?.text).toBe("Guten Tag");
  });
});
