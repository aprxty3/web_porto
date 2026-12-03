import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useBootReady } from "@/components/boot/BootLoader";
import { scrambleFrame } from "@/lib/scramble";
import { cn } from "@/lib/utils";

export type DecodeTextProps = {
  text: string;
  className?: string;
  durationMs?: number;
};

const FRAME_STEP_MS = 28;

export function DecodeText({
  text,
  className,
  durationMs = 600,
}: DecodeTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const bootReady = useBootReady();
  const active = isInView && bootReady;
  const reducedMotion = useReducedMotion();
  const [scrambled, setScrambled] = useState<string | null>(null);

  useEffect(() => {
    if (!active || reducedMotion) {
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    let lastDrawTime = -Infinity;

    const tick = (now: number) => {
      startTime ??= now;
      const elapsed = now - startTime;
      const progress = durationMs <= 0 ? 1 : Math.min(1, elapsed / durationMs);

      if (progress >= 1) {
        setScrambled(null);
        return;
      }

      if (now - lastDrawTime >= FRAME_STEP_MS) {
        lastDrawTime = now;
        setScrambled(scrambleFrame(text, progress));
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [active, reducedMotion, text, durationMs]);

  const shown = !reducedMotion && scrambled !== null ? scrambled : text;

  return (
    <m.span
      ref={ref}
      className={cn("inline-block", className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: reducedMotion ? 0.25 : 0.18, ease: "easeOut" }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </m.span>
  );
}
