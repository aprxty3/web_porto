import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type CursorProps = {
  inverted?: boolean;
};

const INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

function isTextInputTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return target.closest(INPUT_SELECTOR) !== null;
}

export function Cursor({ inverted = false }: CursorProps) {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const coordRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const updateEnabled = () => {
      setEnabled(media.matches && !reducedMotion);
    };

    updateEnabled();
    media.addEventListener("change", updateEnabled);
    return () => {
      media.removeEventListener("change", updateEnabled);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let frameId = 0;
    let clientX = 0;
    let clientY = 0;
    let visible = false;

    const flush = () => {
      frameId = 0;
      const container = containerRef.current;
      if (!container) return;

      container.style.opacity = visible ? "1" : "0";
      container.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;

      if (coordRef.current) {
        const x = String(Math.max(0, Math.round(clientX))).padStart(4, "0");
        const y = String(Math.max(0, Math.round(clientY))).padStart(4, "0");
        coordRef.current.textContent = `X ${x} Y ${y}`;

        // Flip readout inside the viewport when the pointer approaches right/bottom edges.
        const flipX = clientX > window.innerWidth - 136;
        const flipY = clientY > window.innerHeight - 48;
        coordRef.current.style.transform = `translate3d(${flipX ? "calc(-100% - 24px)" : "0px"}, ${flipY ? "calc(-100% - 24px)" : "0px"}, 0)`;
      }
    };

    const schedule = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(flush);
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        visible = false;
        schedule();
        return;
      }

      clientX = event.clientX;
      clientY = event.clientY;
      visible = !isTextInputTarget(event.target);
      schedule();
    };

    const handleHide = () => {
      visible = false;
      schedule();
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleHide);
    window.addEventListener("blur", handleHide);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleHide);
      window.removeEventListener("blur", handleHide);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0, transform: "translate3d(-100px, -100px, 0)" }}
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[60] transition-opacity duration-150 will-change-transform",
        inverted ? "text-inverted-foreground" : "text-foreground",
      )}
    >
      {/* Crosshair centered on cursor tip */}
      <span className="absolute -top-2.5 -left-2.5 flex h-5 w-5 items-center justify-center">
        <span className="absolute h-px w-5 bg-primary/75" />
        <span className="absolute h-5 w-px bg-primary/75" />
        <span className="h-1 w-1 rounded-full bg-primary" />
      </span>

      {/* Mono coordinate readout */}
      <span
        ref={coordRef}
        className={cn(
          "absolute top-3.5 left-3.5 whitespace-nowrap rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] backdrop-blur-xs",
          inverted
            ? "border-inverted-foreground/20 bg-inverted-background/85 text-inverted-foreground/75"
            : "border-line bg-background/85 text-muted-foreground",
        )}
      >
        X 0000 Y 0000
      </span>
    </div>
  );
}
