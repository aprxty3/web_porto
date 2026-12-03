export const PAD_CHORDS: readonly (readonly number[])[] = [
  // Dm9, Bbmaj7/9, Fmaj9, Am11 — warm, calm technical harmonic progression
  [146.83, 220.0, 261.63, 329.63],
  [116.54, 174.61, 220.0, 293.66],
  [174.61, 220.0, 261.63, 329.63],
  [110.0, 164.81, 220.0, 293.66],
] as const;

export function chordAt(step: number): readonly number[] {
  const length = PAD_CHORDS.length;
  const normalized = ((Math.trunc(step) % length) + length) % length;
  return PAD_CHORDS[normalized] ?? [146.83, 220.0, 261.63, 329.63];
}

export type AudioEngine = {
  readonly supported: boolean;
  readonly enabled: boolean;
  start(): Promise<void>;
  setEnabled(on: boolean): void;
  suspend(): void;
  resume(): void;
  tick(): void;
  dispose(): void;
};

type AudioContextWindow = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

const MASTER_GAIN = 0.125; // ~-18 dB
const PAD_FADE_IN_SEC = 3.0;
const TOGGLE_FADE_SEC = 0.4;
const CHORD_INTERVAL_MS = 8000;
const TICK_THROTTLE_MS = 80;
const CHIME_NOTES = [293.66, 349.23, 440.0, 659.25] as const;
const FILTER_CUTOFFS = [680, 560, 780, 620] as const;

function getBrowserAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as AudioContextWindow;
  if (typeof win.AudioContext === "function") return win.AudioContext;
  if (typeof win.webkitAudioContext === "function") return win.webkitAudioContext;
  return null;
}

export function isAudioContextSupported(): boolean {
  return getBrowserAudioContextCtor() !== null;
}

export function createAudioEngine(
  createContext?: () => AudioContext | null,
): AudioEngine {
  let ctx: AudioContext | null = null;
  let supported = false;

  if (createContext) {
    // Custom factories (used in tests) are probed eagerly so .supported reflects failures immediately.
    try {
      ctx = createContext();
      supported = ctx !== null;
    } catch {
      ctx = null;
      supported = false;
    }
  } else {
    // Browser path checks feature availability without constructing an AudioContext before a user click.
    supported = getBrowserAudioContextCtor() !== null;
  }

  let started = false;
  let enabled = false;
  let suspended = false;
  let disposed = false;
  let chordStep = 0;
  let lastTickMs = -Infinity;
  let inFlightStart: Promise<void> | null = null;
  let chordTimer: ReturnType<typeof setInterval> | null = null;

  let masterGain: GainNode | null = null;
  let lowpass: BiquadFilterNode | null = null;
  let padVoices: { main: OscillatorNode; shimmer: OscillatorNode }[] = [];

  function ensureContext(): AudioContext | null {
    if (disposed || !supported) return null;
    if (ctx) return ctx;

    const Ctor = getBrowserAudioContextCtor();
    if (!Ctor) {
      supported = false;
      return null;
    }

    try {
      ctx = new Ctor();
      return ctx;
    } catch {
      supported = false;
      ctx = null;
      return null;
    }
  }

  function rampGain(param: AudioParam, target: number, durationSec: number) {
    if (!ctx) return;
    const now = ctx.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(target, now + durationSec);
  }

  function playBootChime(audioCtx: AudioContext, destination: GainNode) {
    const baseTime = audioCtx.currentTime + 0.02;

    CHIME_NOTES.forEach((freq, index) => {
      const startAt = baseTime + index * 0.095;
      const stopAt = startAt + 0.55;

      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      osc.type = index % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, startAt);

      env.gain.setValueAtTime(0.0001, startAt);
      env.gain.linearRampToValueAtTime(0.18, startAt + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, stopAt);

      osc.connect(env);
      env.connect(destination);

      osc.onended = () => {
        try {
          osc.disconnect();
          env.disconnect();
        } catch {
          // Ignore teardown errors on closed contexts.
        }
      };

      osc.start(startAt);
      osc.stop(stopAt + 0.02);
    });
  }

  function applyChord(step: number, immediate: boolean) {
    if (!ctx || !lowpass || padVoices.length === 0) return;
    const chord = chordAt(step);
    const now = ctx.currentTime;

    padVoices.forEach((voice, idx) => {
      const freq = chord[idx] ?? chord[0] ?? 220;
      if (immediate) {
        voice.main.frequency.setValueAtTime(freq, now);
        voice.shimmer.frequency.setValueAtTime(freq, now);
      } else {
        voice.main.frequency.setTargetAtTime(freq, now, 1.4);
        voice.shimmer.frequency.setTargetAtTime(freq, now, 1.4);
      }
    });

    const cutoff = FILTER_CUTOFFS[step % FILTER_CUTOFFS.length] ?? 680;
    if (immediate) {
      lowpass.frequency.setValueAtTime(cutoff, now);
    } else {
      lowpass.frequency.setTargetAtTime(cutoff, now, 1.8);
    }
  }

  function stopChordTimer() {
    if (chordTimer !== null) {
      clearInterval(chordTimer);
      chordTimer = null;
    }
  }

  function startChordTimer() {
    stopChordTimer();
    chordTimer = setInterval(() => {
      if (!enabled || suspended || disposed) return;
      chordStep = (chordStep + 1) % PAD_CHORDS.length;
      applyChord(chordStep, false);
    }, CHORD_INTERVAL_MS);
  }

  function buildGraph(audioCtx: AudioContext) {
    const now = audioCtx.currentTime;

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.connect(audioCtx.destination);
    masterGain = master;

    const padFade = audioCtx.createGain();
    padFade.gain.setValueAtTime(0.0001, now);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(FILTER_CUTOFFS[0] ?? 680, now);
    filter.Q.setValueAtTime(0.75, now);
    lowpass = filter;

    padFade.connect(filter);
    filter.connect(master);

    // Subtle stereo/time space via feedback delay when supported by the context.
    if (typeof audioCtx.createDelay === "function") {
      const delay = audioCtx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.38, now);
      const feedback = audioCtx.createGain();
      feedback.gain.setValueAtTime(0.24, now);
      const wet = audioCtx.createGain();
      wet.gain.setValueAtTime(0.22, now);

      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(master);
    }

    const initialChord = chordAt(0);
    const voiceGain = audioCtx.createGain();
    voiceGain.gain.setValueAtTime(1 / (initialChord.length * 1.8), now);
    voiceGain.connect(padFade);

    padVoices = initialChord.map((freq, idx) => {
      const main = audioCtx.createOscillator();
      main.type = "sine";
      main.frequency.setValueAtTime(freq, now);
      main.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, now);
      main.connect(voiceGain);
      main.start(now);

      const shimmer = audioCtx.createOscillator();
      shimmer.type = "triangle";
      shimmer.frequency.setValueAtTime(freq, now);
      shimmer.detune.setValueAtTime(idx % 2 === 0 ? 5 : -5, now);

      const shimmerGain = audioCtx.createGain();
      shimmerGain.gain.setValueAtTime(0.28, now);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(voiceGain);
      shimmer.start(now);

      return { main, shimmer };
    });

    master.gain.linearRampToValueAtTime(MASTER_GAIN, now + 0.04);
    playBootChime(audioCtx, master);

    // Let the chime breathe briefly before the ambient pad fades in over ~3 seconds.
    padFade.gain.setValueAtTime(0.0001, now + 0.25);
    padFade.gain.linearRampToValueAtTime(1, now + 0.25 + PAD_FADE_IN_SEC);
  }

  async function start(): Promise<void> {
    if (disposed || !supported) return;

    if (started) {
      setEnabled(true);
      return;
    }

    if (inFlightStart) {
      return inFlightStart;
    }

    const run = (async () => {
      const audioCtx = ensureContext();
      if (!audioCtx) {
        enabled = false;
        return;
      }

      try {
        if (typeof audioCtx.resume === "function") {
          await audioCtx.resume();
        }
      } catch {
        enabled = false;
        return;
      }

      if (disposed) return;

      try {
        buildGraph(audioCtx);
        started = true;
        enabled = true;
        suspended = false;
        startChordTimer();
      } catch {
        enabled = false;
      }
    })();

    inFlightStart = run;
    try {
      await run;
    } finally {
      if (inFlightStart === run) {
        inFlightStart = null;
      }
    }
  }

  function setEnabled(on: boolean): void {
    if (disposed || !supported || !started || !ctx || !masterGain) {
      if (!on) enabled = false;
      return;
    }

    enabled = on;

    if (on) {
      suspended = false;
      if (ctx.state === "suspended" && typeof ctx.resume === "function") {
        void ctx.resume().catch(() => {
          enabled = false;
        });
      }
      rampGain(masterGain.gain, MASTER_GAIN, TOGGLE_FADE_SEC);
      startChordTimer();
    } else {
      stopChordTimer();
      rampGain(masterGain.gain, 0.0001, TOGGLE_FADE_SEC);
    }
  }

  function suspend(): void {
    if (disposed || !started || !ctx || !masterGain) return;
    suspended = true;
    stopChordTimer();
    rampGain(masterGain.gain, 0.0001, 0.08);
    if (typeof ctx.suspend === "function") {
      void ctx.suspend().catch(() => undefined);
    }
  }

  function resume(): void {
    if (disposed || !started || !enabled || !ctx || !masterGain) return;
    suspended = false;
    if (typeof ctx.resume === "function") {
      void ctx.resume().catch(() => {
        enabled = false;
      });
    }
    rampGain(masterGain.gain, MASTER_GAIN, TOGGLE_FADE_SEC);
    startChordTimer();
  }

  function tick(): void {
    if (disposed || !started || !enabled || suspended || !ctx || !masterGain) {
      return;
    }

    const nowMs = Date.now();
    if (nowMs - lastTickMs < TICK_THROTTLE_MS) return;
    lastTickMs = nowMs;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.028);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.055, now + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

      osc.connect(env);
      env.connect(masterGain);

      osc.onended = () => {
        try {
          osc.disconnect();
          env.disconnect();
        } catch {
          // Ignore teardown errors on closed contexts.
        }
      };

      osc.start(now);
      osc.stop(now + 0.036);
    } catch {
      // Never allow UI ticks to throw.
    }
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    enabled = false;
    suspended = false;
    stopChordTimer();

    for (const voice of padVoices) {
      try {
        voice.main.stop();
        voice.main.disconnect();
        voice.shimmer.stop();
        voice.shimmer.disconnect();
      } catch {
        // Ignore already-stopped oscillators.
      }
    }
    padVoices = [];

    if (ctx && typeof ctx.close === "function") {
      void ctx.close().catch(() => undefined);
    }

    masterGain = null;
    lowpass = null;
    ctx = null;
  }

  return {
    get supported() {
      return supported;
    },
    get enabled() {
      return enabled;
    },
    start,
    setEnabled,
    suspend,
    resume,
    tick,
    dispose,
  };
}
