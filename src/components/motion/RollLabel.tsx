import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type RollLabelProps = {
  text: string;
  className?: string;
};

const CHAR_STAGGER_MS = 18;
const MAX_STAGGER_MS = 220;

export function RollLabel({ text, className }: RollLabelProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={cn("inline-block", className)}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, i) => (
          <span
            key={i}
            style={{
              transitionDelay: `${Math.min(i * CHAR_STAGGER_MS, MAX_STAGGER_MS)}ms`,
            }}
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transform-none motion-reduce:transition-none"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 inline-flex"
      >
        {chars.map((char, i) => (
          <span
            key={i}
            style={{
              transitionDelay: `${Math.min(i * CHAR_STAGGER_MS, MAX_STAGGER_MS)}ms`,
            }}
            className="inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:hidden"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}
