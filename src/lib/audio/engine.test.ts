import { describe, expect, test } from "bun:test";
import { PAD_CHORDS, chordAt, createAudioEngine } from "./engine";

function createFakeAudioContext(options?: {
  rejectResume?: boolean;
  onOscillatorCreated?: () => void;
}) {
  const makeParam = (initial = 0) => ({
    value: initial,
    cancelScheduledValues: () => undefined,
    setValueAtTime: () => undefined,
    linearRampToValueAtTime: () => undefined,
    exponentialRampToValueAtTime: () => undefined,
    setTargetAtTime: () => undefined,
  });

  const makeNode = () => ({
    connect: () => undefined,
    disconnect: () => undefined,
  });

  const ctx = {
    currentTime: 0,
    state: "suspended" as AudioContextState,
    destination: makeNode(),
    createGain: () => ({
      ...makeNode(),
      gain: makeParam(1),
    }),
    createBiquadFilter: () => ({
      ...makeNode(),
      type: "lowpass" as BiquadFilterType,
      frequency: makeParam(800),
      Q: makeParam(1),
    }),
    createDelay: () => ({
      ...makeNode(),
      delayTime: makeParam(0.3),
    }),
    createOscillator: () => {
      options?.onOscillatorCreated?.();
      return {
        ...makeNode(),
        type: "sine" as OscillatorType,
        frequency: makeParam(440),
        detune: makeParam(0),
        start: () => undefined,
        stop: () => undefined,
        onended: null as (() => void) | null,
      };
    },
    resume: () => {
      if (options?.rejectResume) {
        return Promise.reject(new Error("Autoplay blocked"));
      }
      ctx.state = "running";
      return Promise.resolve();
    },
    suspend: () => {
      ctx.state = "suspended";
      return Promise.resolve();
    },
    close: () => {
      ctx.state = "closed";
      return Promise.resolve();
    },
  };

  return ctx as unknown as AudioContext;
}

describe("audio engine", () => {
  test("chordAt wraps cleanly and all chord frequencies are within [55, 1760]", () => {
    expect(PAD_CHORDS.length).toBeGreaterThan(0);
    expect(chordAt(PAD_CHORDS.length)).toEqual(chordAt(0));
    expect(chordAt(-1)).toEqual(chordAt(PAD_CHORDS.length - 1));

    for (const chord of PAD_CHORDS) {
      expect(chord.length).toBeGreaterThan(0);
      for (const freq of chord) {
        expect(freq).toBeGreaterThanOrEqual(55);
        expect(freq).toBeLessThanOrEqual(1760);
      }
    }
  });

  test("null factory marks engine unsupported and resolves start()", async () => {
    const engine = createAudioEngine(() => null);
    expect(engine.supported).toBe(false);
    const result = await engine.start();
    expect(result).toBeUndefined();
    expect(engine.enabled).toBe(false);
    engine.dispose();
  });

  test("throwing factory marks engine unsupported and resolves start()", async () => {
    const engine = createAudioEngine(() => {
      throw new Error("AudioContext disabled");
    });
    expect(engine.supported).toBe(false);
    const result = await engine.start();
    expect(result).toBeUndefined();
    expect(engine.enabled).toBe(false);
    engine.dispose();
  });

  test("rejected resume() resolves start() and leaves the engine disabled", async () => {
    const engine = createAudioEngine(() =>
      createFakeAudioContext({ rejectResume: true }),
    );
    expect(engine.supported).toBe(true);
    const result = await engine.start();
    expect(result).toBeUndefined();
    expect(engine.enabled).toBe(false);
    engine.dispose();
  });

  test("start() is idempotent and does not stack oscillators on repeated calls or toggling", async () => {
    let oscCount = 0;
    const engine = createAudioEngine(() =>
      createFakeAudioContext({
        onOscillatorCreated: () => {
          oscCount += 1;
        },
      }),
    );

    await Promise.all([engine.start(), engine.start()]);
    expect(engine.enabled).toBe(true);
    const countAfterStart = oscCount;
    expect(countAfterStart).toBeGreaterThan(0);

    engine.setEnabled(false);
    expect(engine.enabled).toBe(false);
    engine.setEnabled(true);
    expect(engine.enabled).toBe(true);
    engine.suspend();
    engine.resume();
    await engine.start();

    expect(oscCount).toBe(countAfterStart);
    engine.dispose();
  });

  test("tick() is throttled and only fires while enabled and active", async () => {
    let oscCount = 0;
    const engine = createAudioEngine(() =>
      createFakeAudioContext({
        onOscillatorCreated: () => {
          oscCount += 1;
        },
      }),
    );

    engine.tick();
    expect(oscCount).toBe(0);

    await engine.start();
    const afterStart = oscCount;

    engine.tick();
    engine.tick();
    expect(oscCount).toBe(afterStart + 1);

    engine.setEnabled(false);
    engine.tick();
    expect(oscCount).toBe(afterStart + 1);

    engine.dispose();
  });
});
