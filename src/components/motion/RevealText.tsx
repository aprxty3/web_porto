import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useBootReady } from "@/components/boot/BootLoader";
import { cn } from "@/lib/utils";

export type RevealTextProps = {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  text: string;
  className?: string;
  delay?: number;
  id?: string;
  accentPeriod?: boolean;
};

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealText({
  as = "p",
  text,
  className,
  delay = 0,
  id,
  accentPeriod = false,
}: RevealTextProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const bootReady = useBootReady();
  const active = isInView && bootReady;
  const reducedMotion = useReducedMotion();
  const Tag = as;
  const lines = text.split("\n");

  return (
    <Tag ref={ref} id={id} className={cn(className)}>
      {lines.map((line, i) => {
        const isLast = i === lines.length - 1;
        const hasAccentPeriod = accentPeriod && isLast && line.endsWith(".");

        return (
          <span
            key={`${i}-${line}`}
            className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
          >
            <m.span
              className="block motion-reduce:transform-none!"
              initial={{ y: "105%", opacity: 0 }}
              animate={
                active
                  ? { y: "0%", opacity: 1 }
                  : { y: "105%", opacity: 0 }
              }
              transition={
                reducedMotion
                  ? {
                      opacity: {
                        duration: 0.25,
                        delay: delay + i * 0.04,
                        ease: "easeOut",
                      },
                      y: { duration: 0 },
                    }
                  : {
                      duration: 0.65,
                      delay: delay + i * 0.08,
                      ease: REVEAL_EASE,
                    }
              }
            >
              {hasAccentPeriod ? (
                <>
                  {line.slice(0, -1)}
                  <span className="text-primary">.</span>
                </>
              ) : line.length > 0 ? (
                line
              ) : (
                "\u00A0"
              )}
            </m.span>
          </span>
        );
      })}
    </Tag>
  );
}
