import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { formatChapter } from "@/lib/chapters";
import { yearsActive } from "@/data/content";
import { cn } from "@/lib/utils";

export type StatusBarProps = {
  activeChapter: number;
  inverted?: boolean;
};

export function StatusBar({ activeChapter, inverted = false }: StatusBarProps) {
  const { scrollYProgress } = useScroll();
  const formatted = formatChapter(activeChapter);
  const slashIndex = formatted.indexOf("/");
  const sysPrefix =
    slashIndex > 0 ? formatted.slice(0, slashIndex).trimEnd() : formatted;
  const sysRest = slashIndex > 0 ? formatted.slice(slashIndex) : "";
  const uptime = String(yearsActive()).padStart(2, "0");

  return (
    <div
      role="status"
      aria-live="off"
      className={cn(
        // Hidden on phones: on a ~375px-wide screen the fixed bar would cover content for little gain.
        "fixed right-2.5 bottom-2.5 left-2.5 z-40 h-10 border-t max-sm:hidden backdrop-blur-md transition-colors duration-300 md:right-4 md:bottom-4 md:left-4",
        inverted
          ? "border-inverted-foreground/15 bg-inverted-background/85 text-inverted-foreground"
          : "border-line bg-background/80 text-foreground",
      )}
    >
      <div className="flex h-full items-center justify-between gap-2.5 px-3 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3 md:px-8">
        <div className="min-w-0 truncate font-mono text-[9.5px] tracking-[0.08em] uppercase sm:hud-label">
          <span
            className={cn(
              "font-medium",
              inverted ? "text-inverted-foreground" : "text-foreground",
            )}
          >
            {sysPrefix}
          </span>
          {sysRest && (
            <span
              className={cn(
                "ml-1",
                inverted
                  ? "text-inverted-foreground/60"
                  : "text-muted-foreground",
              )}
            >
              {sysRest}
            </span>
          )}
        </div>

        <div
          aria-hidden="true"
          className={cn(
            "relative h-[2px] w-12 shrink-0 overflow-hidden sm:w-44 md:w-72 lg:w-96",
            inverted
              ? "bg-inverted-foreground/15"
              : "bg-foreground/12",
          )}
        >
          <m.div
            style={{ scaleX: scrollYProgress }}
            className="h-full w-full origin-left bg-primary"
          />
        </div>

        <div
          className={cn(
            "shrink-0 text-right font-mono text-[9.5px] tracking-[0.08em] uppercase sm:hud-label",
            inverted
              ? "text-inverted-foreground/60"
              : "text-muted-foreground",
          )}
        >
          <span className="hidden sm:inline">
            UTC+07:00 · UPTIME {uptime}Y
          </span>
          <span className="sm:hidden">UTC+07 · {uptime}Y</span>
        </div>
      </div>
    </div>
  );
}
