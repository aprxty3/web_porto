import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
  type RefObject,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useBootReady } from "@/components/boot/BootLoader";
import { canRunHeroScene, readDeviceEnv } from "@/lib/device";
import { cn } from "@/lib/utils";
import { useSound } from "@/components/providers/SoundProvider";

const LazyCardsCanvas = dynamic(() => import("./CardsCanvas"), {
  ssr: false,
});

let preloadPromise: Promise<unknown> | null = null;

export function preloadHeroScene(): Promise<unknown> {
  preloadPromise ??= import("./CardsCanvas").catch(() => undefined);
  return preloadPromise;
}

type ErrorBoundaryProps = {
  onError: () => void;
  fallback: ReactNode;
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class SceneErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HeroPoster() {
  return (
    <div
      data-hero-poster
      className="relative h-full w-full overflow-hidden"
    >
      {/* Phones and tablets get the scattered backdrop they would see live, desktops the wide one. */}
      <Image
        src="/assets/hero-poster-mobile.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center lg:hidden"
      />
      <Image
        src="/assets/hero-poster.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center max-lg:hidden"
      />
    </div>
  );
}

type HeroSceneProps = {
  eventSourceRef: RefObject<HTMLElement | null>;
};

export function HeroScene({ eventSourceRef }: HeroSceneProps) {
  const { tick } = useSound();
  const bootReady = useBootReady();
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<"pending" | "canvas" | "poster">("pending");
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1023px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      setIsMobile(mobileQuery.matches);
      const env = readDeviceEnv();
      const allowed = canRunHeroScene({
        ...env,
        reducedMotion: env.reducedMotion || Boolean(reducedMotion),
      });
      setMode((prev) => {
        if (prev === "poster" && !allowed) return "poster";
        return allowed ? "canvas" : "poster";
      });
    };

    evaluate();
    mobileQuery.addEventListener("change", evaluate);
    motionQuery.addEventListener("change", evaluate);

    return () => {
      mobileQuery.removeEventListener("change", evaluate);
      motionQuery.removeEventListener("change", evaluate);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  const handleSceneError = useCallback(() => {
    setMode("poster");
  }, []);

  const handleSceneReady = useCallback(() => {
    setCanvasReady(true);
  }, []);

  const showCanvas = mode === "canvas" && bootReady;
  const active = inView && tabVisible;

  return (
    <div
      ref={containerRef}
      data-scene-mode={mode}
      className="relative h-full w-full"
    >
      {mode === "poster" && <HeroPoster />}

      {showCanvas && (
        <SceneErrorBoundary
          onError={handleSceneError}
          fallback={<HeroPoster />}
        >
          <div
            className={cn(
              "h-full w-full transition-opacity duration-500",
              canvasReady ? "opacity-100" : "opacity-0",
            )}
          >
            <LazyCardsCanvas
              active={active}
              isMobile={isMobile}
              eventSourceRef={eventSourceRef}
              onCardTap={tick}
              onReady={handleSceneReady}
              onError={handleSceneError}
            />
          </div>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
