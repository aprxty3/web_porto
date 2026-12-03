import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

export type RevealTextProps = {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  className?: string;
  delay?: number;
  id?: string;
};

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealText({
  as = "p",
  text,
  className,
  delay = 0,
  id,
}: RevealTextProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;
  const lines = text.split("\n");

  return (
    <Tag id={id} className={cn(className)}>
      {lines.map((line, i) => (
        <span
          key={`${i}-${line}`}
          className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
        >
          <m.span
            className="block"
            initial={reducedMotion ? { opacity: 0 } : { y: "105%", opacity: 0 }}
            whileInView={reducedMotion ? { opacity: 1 } : { y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              reducedMotion
                ? {
                    duration: 0.25,
                    delay: delay + i * 0.04,
                    ease: "easeOut",
                  }
                : {
                    duration: 0.65,
                    delay: delay + i * 0.08,
                    ease: REVEAL_EASE,
                  }
            }
          >
            {line.length > 0 ? line : "\u00A0"}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}
