import { useEffect, useRef } from "react";

const GLYPHS = "01アイウエオカキクケコサシスセソ<>/{}[]=+*#$%&ABCDEF".split("");
const CELL = 16;
const FRAME_MS = 50;

/**
 * Background "digital rain" for the boot screen: falling glyph columns with an accent head and a
 * fading trail. Throttled to ~20 fps, paused while the tab is hidden, and drawn once (static) when
 * the visitor prefers reduced motion.
 */
export function MatrixRain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let drops: number[] = [];
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${CELL - 3}px ui-monospace, monospace`;
      drops = Array.from({ length: Math.ceil(width / CELL) }, () => Math.random() * -40);
    };

    const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "0";

    const draw = () => {
      ctx.fillStyle = "rgba(14, 12, 20, 0.16)";
      ctx.fillRect(0, 0, width, height);
      drops.forEach((row, col) => {
        const x = col * CELL;
        const y = row * CELL;
        ctx.fillStyle = "rgba(155, 135, 245, 0.9)";
        ctx.fillText(pick(), x, y);
        ctx.fillStyle = "rgba(141, 138, 154, 0.35)";
        ctx.fillText(pick(), x, y - CELL);
        drops[col] = y > height && Math.random() > 0.975 ? 0 : row + 1;
      });
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      for (let i = 0; i < 60; i += 1) draw();
      return () => window.removeEventListener("resize", resize);
    }

    let frame = 0;
    let last = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (document.hidden || now - last < FRAME_MS) return;
      last = now;
      draw();
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
