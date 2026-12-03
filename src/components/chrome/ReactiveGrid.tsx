import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Fixed background grid revealed by a spotlight that follows the pointer, plus a faint static
 * noise layer. Position is written to CSS variables once per frame, so React never re-renders.
 */
export function ReactiveGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--grid-x", `${x}px`);
      el.style.setProperty("--grid-y", `${y}px`);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div ref={ref} aria-hidden="true" className="reactive-grid pointer-events-none fixed inset-0 z-0">
      <div className="reactive-grid__lines absolute inset-0" />
      <div className="reactive-grid__glow absolute inset-0" />
      <div className="reactive-grid__noise absolute inset-0" />
    </div>
  );
}
