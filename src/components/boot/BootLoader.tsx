import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import {
  experiences,
  games,
  personalProjects,
  services,
  workProjects,
  yearsActive,
} from "@/data/content";
import {
  bootProgress,
} from "@/lib/boot";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { useSound } from "@/components/providers/SoundProvider";
import { GREETINGS, speakGreeting } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

const BootReadyContext = createContext(true);

export const BootReadyProvider = BootReadyContext.Provider;

export function useBootReady(): boolean {
  return useContext(BootReadyContext);
}

export type BootLoaderProps = {
  /** Called on the start tap: the user gesture that unlocks audio. */
  onStart: () => void;
  onEnter: () => void;
  readiness: Promise<unknown>[];
};

const AUTO_ENTER_DELAY_MS = 450;
const MIN_GREETING_MS = 380;
const KEYSTROKE_GAP_MS = 55;

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const TOTAL_PROJECTS =
  workProjects.length + personalProjects.length + games.length;
const TOTAL_ROLES = experiences.length;
const TOTAL_SERVICES = services.length;

const subscribeResize = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};
const getClientWidth = () => window.innerWidth;
const getClientHeight = () => window.innerHeight;
const serverZero = () => 0;

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function BootCrosshair({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-foreground/45",
        className,
      )}
    >
      <span className="absolute h-px w-3 bg-current" />
      <span className="absolute h-3 w-px bg-current" />
    </span>
  );
}

export function BootLoader({ onStart, onEnter, readiness }: BootLoaderProps) {
  const reducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();
  const { supported: audioSupported, tick } = useSound();

  const width = useSyncExternalStore(
    subscribeResize,
    getClientWidth,
    serverZero,
  );
  const height = useSyncExternalStore(
    subscribeResize,
    getClientHeight,
    serverZero,
  );

  const [progress, setProgress] = useState(0);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [greetingsDone, setGreetingsDone] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [runtimeReady, setRuntimeReady] = useState(false);

  const enteredRef = useRef(false);

  const isComplete = progress >= 100;
  const uptime = pad2(yearsActive());

  // Lock page scroll while the boot overlay is active.
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      lenis?.start();
    };
  }, [lenis]);

  // Track readiness promises and drive the 000-100 progress counter with min duration and hard cap.
  useEffect(() => {
    let cancelled = false;
    let readyCount = 0;
    const readyTotal = readiness.length;

    const handleSettled = () => {
      if (cancelled) return;
      readyCount += 1;
      if (readyCount >= readyTotal) {
        setRuntimeReady(true);
      }
    };

    if (readyTotal === 0) {
      queueMicrotask(() => {
        if (!cancelled) setRuntimeReady(true);
      });
    } else {
      for (const promise of readiness) {
        void Promise.resolve(promise).then(handleSettled, handleSettled);
      }
    }

    if ("fonts" in document) {
      void document.fonts.ready.then(
        () => {
          if (!cancelled) setFontsLoaded(true);
        },
        () => {
          if (!cancelled) setFontsLoaded(true);
        },
      );
    } else {
      queueMicrotask(() => {
        if (!cancelled) setFontsLoaded(true);
      });
    }

    const startMs = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const next = bootProgress({
        elapsedMs: now - startMs,
        readyCount,
        readyTotal,
      });

      setProgress((prev) => (next > prev ? next : prev));

      if (next < 100) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
    };
  }, [readiness]);

  // After the start tap, speak each greeting in its own language while it is on screen.
  useEffect(() => {
    if (!started) return;
    let cancelled = false;
    void (async () => {
      for (let index = 0; index < GREETINGS.length; index += 1) {
        if (cancelled) return;
        setGreetingIndex(index);
        const greeting = GREETINGS[index];
        if (!greeting) continue;
        await Promise.all([
          speakGreeting(greeting),
          new Promise((resolve) => window.setTimeout(resolve, MIN_GREETING_MS)),
        ]);
      }
      if (!cancelled) setGreetingsDone(true);
    })();
    return () => {
      cancelled = true;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [started]);

  // A short burst of key ticks as each boot log line "types" in.
  useEffect(() => {
    if (!started) return;
    const timers = [0, 1, 2].map((n) => window.setTimeout(tick, n * KEYSTROKE_GAP_MS));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [greetingIndex, started, tick]);

  function handleStart() {
    if (started) return;
    onStart();
    setStarted(true);
  }

  // Hand off on its own once loading completes; a short hold lets the 100% state register.
  useEffect(() => {
    if (!isComplete || !greetingsDone || enteredRef.current) return;
    const timer = window.setTimeout(() => {
      enteredRef.current = true;
      onEnter();
    }, AUTO_ENTER_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isComplete, greetingsDone, onEnter]);

  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + 260} 0 ${height} L0 0`;
  const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;

  const displayGreeting = (GREETINGS[greetingIndex] ?? GREETINGS[0])?.text ?? "Hello";
  // Log lines reveal one per spoken greeting once started.
  const logVisible = (order: number) => started && greetingIndex >= order;

  const bootLogs = [
    {
      id: "init",
      ok: true,
      visible: true,
      text: "SYS.INIT // APRXTY.SITE CONSOLE",
    },
    {
      id: "index",
      ok: progress >= 18,
      visible: logVisible(1),
      text: `INDEX // ${TOTAL_PROJECTS} PROJECTS · ${pad2(TOTAL_ROLES)} ROLES · ${pad2(TOTAL_SERVICES)} SERVICES`,
    },
    {
      id: "fonts",
      ok: fontsLoaded || isComplete,
      visible: logVisible(2),
      text: "FONTS // CLASH GROTESK · GEIST · JETBRAINS MONO",
    },
    {
      id: "runtime",
      ok: runtimeReady || isComplete,
      visible: logVisible(3),
      text:
        runtimeReady || isComplete
          ? "RUNTIME // DOCUMENT READY · HERO SCENE READY"
          : "RUNTIME // DOCUMENT READY · HERO SCENE LOADING",
    },
    {
      id: "audio",
      ok: audioSupported,
      visible: logVisible(4),
      text: audioSupported
        ? "AUDIO // VOICE · KEY TICKS · CLICKS"
        : "AUDIO // WEB AUDIO UNAVAILABLE",
    },
  ];

  return (
    <m.div
      id="boot"
      role="dialog"
      aria-modal="true"
      aria-label="System boot loader"
      initial={{ y: 0, opacity: 1 }}
      exit={
        reducedMotion
          ? {
              opacity: 0,
              transition: { duration: 0.24, ease: "easeOut" },
            }
          : {
              y: "-100vh",
              transition: { duration: 0.85, ease: CURTAIN_EASE, delay: 0.08 },
            }
      }
      onClick={started ? undefined : handleStart}
      className={cn(
        "fixed inset-0 z-[80] flex flex-col bg-background text-foreground",
        !started && "cursor-pointer",
      )}
    >
      {/* Trailing curved curtain SVG for the signature exit lift */}
      {width > 0 && !reducedMotion && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 -z-10 w-full"
          style={{ height: `calc(100% + 280px)` }}
        >
          <m.path
            fill="var(--background)"
            initial={{ d: initialPath }}
            exit={{
              d: targetPath,
              transition: { duration: 0.75, ease: CURTAIN_EASE, delay: 0.12 },
            }}
          />
        </svg>
      )}

      {/* Visible in the server HTML: a JS-driven fade-in would hold the first paint until hydration. */}
      <div className="relative m-2.5 flex flex-1 flex-col justify-between border border-line md:m-4">
        <BootCrosshair className="top-0 left-0" />
        <BootCrosshair className="top-0 left-full" />
        <BootCrosshair className="top-full left-0" />
        <BootCrosshair className="top-full left-full" />

        {/* Top bar */}
        <div className="flex h-14 items-center justify-between border-b border-line px-4 sm:px-6 md:px-8">
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            AP<span className="text-primary">.</span>
          </span>

          <div className="flex items-center gap-4 hud-label text-[10.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-2 text-foreground/85">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-primary"
              />
              <span>SYS // BOOT</span>
            </span>
            <span className="hidden sm:inline">
              UTC+07:00 · UPTIME {uptime}Y
            </span>
          </div>
        </div>

        {/* Center stage: multilingual greeting + truthful boot log */}
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-8 sm:px-8 md:px-12">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 bg-primary"
            />
            <p
              aria-live="off"
              className="font-display text-[clamp(2.75rem,10vw,6.25rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-foreground"
            >
              {displayGreeting}
              <span className="text-primary">.</span>
            </p>
          </div>

          <div className="mt-8 border-t border-line pt-5 sm:mt-10">
            <ul
              aria-label="System boot status"
              className="space-y-2 font-mono text-[11px] tracking-[0.08em] uppercase sm:text-xs"
            >
              {bootLogs.map((entry) => (
                <li
                  key={entry.id}
                  className={cn(
                    "flex items-baseline gap-3 transition-opacity duration-200",
                    // Pending lines stay dimly painted so their reveal is not a new LCP candidate.
                    entry.visible ? "opacity-100" : "opacity-25",
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0",
                      entry.ok ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {entry.ok ? "[ OK ]" : "[ .. ]"}
                  </span>
                  <span className="text-muted-foreground">{entry.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10">
            {/* Fixed slot: the start button leaves without shifting the hint below it. */}
            <div className="min-h-12">
              {!started && (
                <button
                  type="button"
                  autoFocus
                  onClick={(event) => {
                    event.stopPropagation();
                    handleStart();
                  }}
                  className="h-12 w-full rounded-[2px] bg-primary px-10 hud-label font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
                >
                  TAP TO START
                </button>
              )}
            </div>
            {/* Painted from the first frame so it never becomes a late LCP candidate. */}
            <p className="hud-label text-[10px] text-muted-foreground">
              SOUND ON · TAP ANYWHERE OR PRESS ENTER
            </p>
          </div>
        </div>

        {/* Bottom progress bar & 000-100 counter */}
        <div className="border-t border-line px-4 py-3.5 sm:px-6 md:px-8">
          <div className="flex items-center justify-between gap-4">
            <span className="hud-label text-[10.5px] text-muted-foreground">
              {!started
                ? "STANDBY // AWAITING INPUT"
                : isComplete && greetingsDone
                  ? "READY // ENTERING"
                  : "LOADING // SYSTEM CONSOLE"}
            </span>
            <span className="font-mono text-sm font-medium tracking-[0.14em] text-foreground tabular-nums">
              {String(progress).padStart(3, "0")}
              <span className="text-primary">%</span>
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-2.5 h-[2px] w-full overflow-hidden bg-line"
          >
            <div
              style={{ transform: `scaleX(${progress / 100})` }}
              className="h-full w-full origin-left bg-primary transition-transform duration-100 ease-out motion-reduce:transition-none"
            />
          </div>
        </div>
      </div>
    </m.div>
  );
}
