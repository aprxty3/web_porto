import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { scrambleFrame } from "@/lib/scramble";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

const DURATION_MS = 420;

/**
 * Text that re-decodes itself on hover with a tick. The original text keeps the layout box
 * (invisible underneath), so scrambled glyphs of a different width never shift the layout.
 */
export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const { tick } = useSound();

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function run() {
    if (reducedMotion) return;
    tick();
    cancelAnimationFrame(frameRef.current);
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION_MS);
      setDisplay(scrambleFrame(text, progress, Math.random));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
  }

  return (
    <span onPointerEnter={run} className={cn("relative inline-block", className)}>
      <span className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {display}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
