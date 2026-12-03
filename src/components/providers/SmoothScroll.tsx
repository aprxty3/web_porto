import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";

type SmoothScrollContextValue = {
  scrollToId: (id: string) => void;
  lenis: Lenis | null;
};

function nativeScrollToId(id: string, reducedMotion: boolean) {
  if (typeof document === "undefined") return;
  const normalized = id.startsWith("#") ? id.slice(1) : id;
  if (!normalized) return;

  const target = document.getElementById(normalized);
  if (!target) return;

  target.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

const defaultContext: SmoothScrollContextValue = {
  scrollToId: (id: string) => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nativeScrollToId(id, reduced);
  },
  lenis: null,
};

const SmoothScrollContext =
  createContext<SmoothScrollContextValue>(defaultContext);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      Boolean(reducedMotion) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      lenisRef.current = null;
      return;
    }

    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.1,
    });

    lenisRef.current = instance;
    // Publish instance asynchronously so consumers can subscribe without triggering set-state-in-effect.
    const frameId = window.requestAnimationFrame(() => {
      if (lenisRef.current === instance) {
        setLenis(instance);
      }
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      instance.destroy();
      if (lenisRef.current === instance) {
        lenisRef.current = null;
      }
      setLenis(null);
    };
  }, [reducedMotion]);

  const scrollToId = useCallback(
    (id: string) => {
      if (typeof document === "undefined") return;
      const normalized = id.startsWith("#") ? id.slice(1) : id;
      if (!normalized) return;

      const target = document.getElementById(normalized);
      if (!target) return;

      const prefersReduced =
        Boolean(reducedMotion) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!prefersReduced && lenisRef.current) {
        lenisRef.current.scrollTo(target);
        return;
      }

      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    },
    [reducedMotion],
  );

  const activeLenis = reducedMotion ? null : lenis;

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollToId,
      lenis: activeLenis,
    }),
    [scrollToId, activeLenis],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

/**
 * Runs a layout change (e.g. SHOW LESS) and then scrolls so `anchor` stays where it was on screen,
 * instead of leaving the reader far below the collapsed content.
 */
export function useScrollAnchor() {
  const { lenis } = useSmoothScroll();
  return useCallback(
    (anchor: HTMLElement | null, change: () => void) => {
      const before = anchor?.getBoundingClientRect().top;
      change();
      if (!anchor || before === undefined) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const delta = anchor.getBoundingClientRect().top - before;
          if (Math.abs(delta) < 1) return;
          const target = window.scrollY + delta;
          if (lenis) {
            lenis.scrollTo(target, { immediate: true });
          } else {
            window.scrollTo({ top: target, behavior: "instant" });
          }
        });
      });
    },
    [lenis],
  );
}
