import { useReducedMotion } from "motion/react";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

export type SoundToggleProps = {
  inverted?: boolean;
};

const BARS = [
  { duration: "0.95s", delay: "0s", restScale: 0.35 },
  { duration: "0.75s", delay: "0.18s", restScale: 0.55 },
  { duration: "1.1s", delay: "0.08s", restScale: 0.3 },
] as const;

export function SoundToggle({ inverted = false }: SoundToggleProps) {
  const { state, supported, enable, disable } = useSound();
  const reducedMotion = useReducedMotion();

  if (!supported) {
    return null;
  }

  const isOn = state === "on";
  const shouldAnimate = isOn && !reducedMotion;

  function handleClick() {
    if (isOn) {
      disable();
    } else {
      void enable();
    }
  }

  return (
    <button
      type="button"
      data-sound-toggle=""
      aria-pressed={isOn}
      onClick={handleClick}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] border px-2.5 py-1.5 hud-label text-[10.5px] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:min-h-8 md:px-3",
        inverted
          ? isOn
            ? "border-inverted-foreground/35 bg-inverted-foreground/5 text-inverted-foreground hover:border-inverted-foreground/60"
            : "border-inverted-foreground/20 text-inverted-foreground/70 hover:border-inverted-foreground/45 hover:text-inverted-foreground"
          : isOn
            ? "border-primary/50 bg-primary/10 text-foreground hover:border-primary"
            : "border-line text-muted-foreground hover:border-foreground/30 hover:text-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-3 items-end gap-[2px]"
      >
        {BARS.map((bar, index) => (
          <span
            key={index}
            style={
              shouldAnimate
                ? {
                    animation: `sound-bar ${bar.duration} ease-in-out ${bar.delay} infinite`,
                  }
                : {
                    transform: `scaleY(${isOn ? 0.72 : bar.restScale})`,
                  }
            }
            className={cn(
              "block h-3 w-[2px] origin-bottom transition-colors motion-reduce:animate-none!",
              isOn
                ? "bg-primary"
                : inverted
                  ? "bg-inverted-foreground/40"
                  : "bg-muted-foreground/55",
            )}
          />
        ))}
      </span>
      <span>{isOn ? "SOUND ON" : "SOUND OFF"}</span>
    </button>
  );
}
