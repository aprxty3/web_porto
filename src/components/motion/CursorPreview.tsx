import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";

export type PreviewItem = { title: string; image?: string };

const SPRING = { stiffness: 320, damping: 32, mass: 0.6 };

/** Floating screenshot that trails the pointer while a list item is hovered (fine pointers only). */
export function CursorPreview({ item }: { item: PreviewItem | null }) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX + 24);
      y.set(event.clientY + 24);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  if (reducedMotion) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:pointer-fine:block"
    >
      <AnimatePresence>
        {item?.image && (
          <m.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[300px] overflow-hidden rounded-[2px] border border-primary/50 bg-surface p-1.5 shadow-2xl shadow-black/60"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-background">
              <Image src={item.image} alt="" fill sizes="300px" className="object-cover object-top" />
            </div>
            <p className="px-1 pt-1.5 hud-label text-[10px] text-foreground/85">{item.title}</p>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}
