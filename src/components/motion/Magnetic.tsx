import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

export type MagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

const SPRING_CONFIG = {
  stiffness: 260,
  damping: 20,
  mass: 0.4,
} as const;

export function Magnetic({
  children,
  strength = 0.3,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isFinePointerRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    isFinePointerRef.current = media.matches;

    const onChange = (event: MediaQueryListEvent) => {
      isFinePointerRef.current = event.matches;
      if (!event.matches) {
        rawX.set(0);
        rawY.set(0);
      }
    };

    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  }, [rawX, rawY]);

  useEffect(() => {
    if (reducedMotion) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [reducedMotion, rawX, rawY]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      reducedMotion ||
      !isFinePointerRef.current ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);

    rawX.set(dx * strength);
    rawY.set(dy * strength);
  }

  function handlePointerReset() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <m.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerReset}
      onPointerCancel={handlePointerReset}
      className={cn("inline-block motion-reduce:transform-none!", className)}
    >
      {children}
    </m.div>
  );
}
