import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Head from "next/head";
import { AnimatePresence, LazyMotion, useReducedMotion } from "motion/react";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";
import { SoundProvider, useSound } from "@/components/providers/SoundProvider";
import { BootLoader, BootReadyProvider } from "@/components/boot/BootLoader";
import { HudFrame } from "@/components/chrome/HudFrame";
import { ReactiveGrid } from "@/components/chrome/ReactiveGrid";
import { Nav } from "@/components/chrome/Nav";
import { StatusBar } from "@/components/chrome/StatusBar";
import { Cursor } from "@/components/chrome/Cursor";
import { useActiveChapter } from "@/components/chrome/useActiveChapter";
import { CHAPTERS } from "@/lib/chapters";
import { BOOT_KEY, shouldSkipBoot } from "@/lib/boot";
import { canRunHeroScene, readDeviceEnv } from "@/lib/device";
import { preloadHeroScene } from "@/components/scene/HeroScene";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
  navRight?: ReactNode;
  /** Site path for canonical/OG URLs, e.g. "/projects". */
  path?: string;
  /** Sub-pages skip the boot loader and the home chapter status bar. */
  variant?: "home" | "page";
};

type BootPhase = "active" | "exiting" | "done";

const loadMotionFeatures = () =>
  import("@/lib/motion-features").then((mod) => mod.default);

const SITE_URL = "https://aprxty.site";

// Survives client-side navigation (e.g. /projects back to /), unlike component state.
let bootedThisTab = false;

function readNavigationType(): string | undefined {
  const entry = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  return entry?.type;
}

function readBootedEarlier(): boolean {
  try {
    return window.sessionStorage.getItem(BOOT_KEY) !== null;
  } catch {
    return false;
  }
}

function createBootReadiness(): Promise<unknown>[] {
  if (typeof window === "undefined") return [];

  const fontsReady: Promise<unknown> =
    "fonts" in document ? document.fonts.ready : Promise.resolve();

  const windowLoaded: Promise<unknown> =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          window.addEventListener("load", () => resolve(), { once: true });
        });

  const checks: Promise<unknown>[] = [fontsReady, windowLoaded];

  if (canRunHeroScene(readDeviceEnv())) {
    checks.push(preloadHeroScene());
  }

  return checks;
}

function ChromeShell({
  children,
  className,
  navRight,
  variant = "home",
}: {
  children: ReactNode;
  className?: string;
  navRight?: ReactNode;
  variant?: "home" | "page";
}) {
  const isHome = variant === "home";
  const activeChapter = useActiveChapter();
  const isInverted = CHAPTERS[activeChapter]?.id === "discipline";
  const reducedMotion = useReducedMotion();
  const { enable } = useSound();

  const [bootPhase, setBootPhase] = useState<BootPhase>(
    isHome && !bootedThisTab ? "active" : "done",
  );
  const [bootReady, setBootReady] = useState(!isHome || bootedThisTab);
  const revealTimerRef = useRef<number | null>(null);

  const readiness = useMemo(() => createBootReadiness(), []);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
    };
  }, []);

  // Coming back to home from inside the site skips the intro; sound then starts on the first gesture.
  useEffect(() => {
    if (!isHome) return;
    const skip = shouldSkipBoot({
      bootedThisTab,
      bootedEarlier: readBootedEarlier(),
      navigationType: readNavigationType(),
    });
    if (!skip) return;
    bootedThisTab = true;
    queueMicrotask(() => {
      setBootPhase("done");
      setBootReady(true);
    });
    const start = () => {
      void enable();
      window.removeEventListener("pointerdown", start, true);
      window.removeEventListener("keydown", start, true);
    };
    window.addEventListener("pointerdown", start, true);
    window.addEventListener("keydown", start, true);
    return () => {
      window.removeEventListener("pointerdown", start, true);
      window.removeEventListener("keydown", start, true);
    };
  }, [isHome, enable]);

  const handleBootEnter = useCallback(
    () => {
      bootedThisTab = true;
      try {
        window.sessionStorage.setItem(BOOT_KEY, "1");
      } catch {
        // Storage can be blocked (private mode); the boot simply shows again next time.
      }
      setBootPhase("exiting");

      const delayMs = reducedMotion ? 80 : 260;
      revealTimerRef.current = window.setTimeout(() => {
        setBootReady(true);
      }, delayMs);
    },
    [reducedMotion],
  );

  // The start tap is the user gesture that unlocks audio and, on iOS, motion sensors for the hero tilt.
  const handleBootStart = useCallback(() => {
    void enable();
    const orientation = window.DeviceOrientationEvent as unknown as
      | { requestPermission?: () => Promise<string> }
      | undefined;
    void orientation?.requestPermission?.().catch(() => undefined);
  }, [enable]);

  const handleExitComplete = useCallback(() => {
    setBootPhase("done");
    setBootReady(true);
  }, []);

  const rightSlot = (
    <>
      {navRight}
    </>
  );

  return (
    <BootReadyProvider value={bootReady}>
      <a
        href={isHome ? "#identity" : "#main"}
        className="sr-only fixed top-6 left-6 z-[70] rounded-[2px] border border-primary bg-background px-4 py-2 hud-label text-foreground focus:not-sr-only focus:outline-hidden focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <ReactiveGrid />
      <HudFrame inverted={isInverted} />
      <Nav
        activeChapter={activeChapter}
        inverted={isInverted}
        right={rightSlot}
      />

      <main id="main" className={cn("relative z-10 w-full", className)}>
        {children}
      </main>

      {isHome && <StatusBar activeChapter={activeChapter} inverted={isInverted} />}
      <Cursor inverted={isInverted} />

      {bootPhase !== "done" && (
        <AnimatePresence onExitComplete={handleExitComplete}>
          {bootPhase === "active" && (
            <BootLoader
              key="system-boot"
              onStart={handleBootStart}
              onEnter={handleBootEnter}
              readiness={readiness}
            />
          )}
        </AnimatePresence>
      )}
    </BootReadyProvider>
  );
}

export default function Container(props: ContainerProps) {
  const { children, className, navRight, path = "/", variant, ...customMeta } = props;
  const meta = {
    title: "Aprxty",
    description: "Software Engineer (Mobile & Backend Developer)",
    image: `${SITE_URL}/assets/logo.webp`,
    type: "website",
    ...customMeta,
  };

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <SoundProvider>
        <SmoothScrollProvider>
          <Head>
            <title>{meta.title}</title>
            <meta name="robots" content="follow, index" />
            <meta name="theme-color" content="#0E0C14" />
            <meta content={meta.description} name="description" />
            <link rel="canonical" href={`${SITE_URL}${path}`} />
            <meta property="og:url" content={`${SITE_URL}${path}`} />
            <meta property="og:type" content={meta.type} />
            <meta property="og:site_name" content="Aprxty" />
            <meta property="og:description" content={meta.description} />
            <meta property="og:title" content={meta.title} />
            <meta property="og:image" content={meta.image} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="Aprxty" />
            <meta name="twitter:title" content={meta.title} />
            <meta name="twitter:description" content={meta.description} />
            <meta name="twitter:image" content={meta.image} />
            <link rel="manifest" href="/manifest.json" />
            <link
              rel="preload"
              href="/fonts/ClashGrotesk-Variable.woff2"
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
            <link rel="apple-touch-icon" href="/icon-192x192.png" />
          </Head>

          <ChromeShell className={className} navRight={navRight} variant={variant}>
            {children}
          </ChromeShell>
        </SmoothScrollProvider>
      </SoundProvider>
    </LazyMotion>
  );
}
