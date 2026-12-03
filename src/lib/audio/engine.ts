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

// Short interface sounds only (chime, ticks); there is no continuous music.
const MASTER_GAIN = 0.2;
const TOGGLE_FADE_SEC = 0.4;
const TICK_THROTTLE_MS = 45;
const CHIME_NOTES = [293.66, 349.23, 440.0, 659.25] as const;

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
  let lastTickMs = -Infinity;
  let inFlightStart: Promise<void> | null = null;

  let masterGain: GainNode | null = null;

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

  function buildGraph(audioCtx: AudioContext) {
    const now = audioCtx.currentTime;

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.connect(audioCtx.destination);
    masterGain = master;

    master.gain.linearRampToValueAtTime(MASTER_GAIN, now + 0.04);
    playBootChime(audioCtx, master);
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
    } else {
      rampGain(masterGain.gain, 0.0001, TOGGLE_FADE_SEC);
    }
  }

  function suspend(): void {
    if (disposed || !started || !ctx || !masterGain) return;
    suspended = true;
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
      // Small pitch jitter so rapid ticks read like keystrokes instead of one repeated beep.
      const pitch = 1 + (Math.random() - 0.5) * 0.3;
      osc.type = "square";
      osc.frequency.setValueAtTime(1600 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(700 * pitch, now + 0.028);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.06, now + 0.003);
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
    if (ctx && typeof ctx.close === "function") {
      void ctx.close().catch(() => undefined);
    }

    masterGain = null;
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
