import { cn } from "@/lib/utils";

export type HudFrameProps = {
  inverted?: boolean;
};

const DESKTOP_TICKS = Array.from({ length: 11 }, (_, i) => i + 1);
const MOBILE_TICKS = Array.from({ length: 3 }, (_, i) => i + 1);
const SIDE_TICKS = [25, 75] as const;

function Crosshair({
  className,
  inverted,
}: {
  className: string;
  inverted: boolean;
}) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-colors duration-300",
        inverted ? "text-inverted-foreground/45" : "text-foreground/40",
        className,
      )}
    >
      <span className="absolute h-px w-3 bg-current" />
      <span className="absolute h-3 w-px bg-current" />
    </span>
  );
}

export function HudFrame({ inverted = false }: HudFrameProps) {
  const borderColor = inverted
    ? "border-inverted-foreground/15"
    : "border-line";
  const tickColor = inverted
    ? "bg-inverted-foreground/25"
    : "bg-foreground/20";

  return (
    <>
      {/* Subtle column guide lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-2.5 z-20 overflow-hidden select-none md:inset-4"
      >
        <div className="hidden h-full w-full grid-cols-12 md:grid">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={cn(
                "h-full border-r last:border-r-0 transition-colors duration-300",
                inverted
                  ? "border-inverted-foreground/[0.045]"
                  : "border-foreground/[0.035]",
              )}
            />
          ))}
        </div>
        <div className="grid h-full w-full grid-cols-4 md:hidden">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className={cn(
                "h-full border-r last:border-r-0 transition-colors duration-300",
                inverted
                  ? "border-inverted-foreground/[0.05]"
                  : "border-foreground/[0.04]",
              )}
            />
          ))}
        </div>
      </div>

      {/* Outer HUD border, crosshairs, and ruler ticks above Nav/StatusBar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 select-none"
      >
        <div
          className={cn(
            "absolute inset-2.5 border transition-colors duration-300 md:inset-4",
            borderColor,
          )}
        >
        {/* Corner crosshairs */}
        <Crosshair className="top-0 left-0" inverted={inverted} />
        <Crosshair className="top-0 left-full" inverted={inverted} />
        <Crosshair className="top-full left-0" inverted={inverted} />
        <Crosshair className="top-full left-full" inverted={inverted} />

        {/* Vertical mid-edge crosshairs (desktop) */}
        <Crosshair
          className="top-1/2 left-0 hidden md:flex"
          inverted={inverted}
        />
        <Crosshair
          className="top-1/2 left-full hidden md:flex"
          inverted={inverted}
        />

        {/* Top & bottom ruler ticks — desktop (12 cols) */}
        <div className="hidden md:block">
          {DESKTOP_TICKS.map((n) => (
            <span
              key={`dt-${n}`}
              style={{ left: `${(n / 12) * 100}%` }}
              className={cn(
                "absolute top-0 h-1.5 w-px -translate-x-1/2 transition-colors duration-300",
                tickColor,
              )}
            />
          ))}
          {DESKTOP_TICKS.map((n) => (
            <span
              key={`db-${n}`}
              style={{ left: `${(n / 12) * 100}%` }}
              className={cn(
                "absolute bottom-0 h-1.5 w-px -translate-x-1/2 transition-colors duration-300",
                tickColor,
              )}
            />
          ))}
        </div>

        {/* Top & bottom ruler ticks — mobile (4 cols) */}
        <div className="md:hidden">
          {MOBILE_TICKS.map((n) => (
            <span
              key={`mt-${n}`}
              style={{ left: `${(n / 4) * 100}%` }}
              className={cn(
                "absolute top-0 h-1.5 w-px -translate-x-1/2 transition-colors duration-300",
                tickColor,
              )}
            />
          ))}
          {MOBILE_TICKS.map((n) => (
            <span
              key={`mb-${n}`}
              style={{ left: `${(n / 4) * 100}%` }}
              className={cn(
                "absolute bottom-0 h-1.5 w-px -translate-x-1/2 transition-colors duration-300",
                tickColor,
              )}
            />
          ))}
        </div>

        {/* Left & right quarter ticks */}
        {SIDE_TICKS.map((pct) => (
          <span
            key={`sl-${pct}`}
            style={{ top: `${pct}%` }}
            className={cn(
              "absolute left-0 h-px w-1.5 -translate-y-1/2 transition-colors duration-300",
              tickColor,
            )}
          />
        ))}
        {SIDE_TICKS.map((pct) => (
          <span
            key={`sr-${pct}`}
            style={{ top: `${pct}%` }}
            className={cn(
              "absolute right-0 h-px w-1.5 -translate-y-1/2 transition-colors duration-300",
              tickColor,
            )}
          />
        ))}
        </div>
      </div>
    </>
  );
}
