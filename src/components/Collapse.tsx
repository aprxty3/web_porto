import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { RollLabel } from "@/components/motion/RollLabel";
import { useScrollAnchor } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

/** How many items stay visible while collapsed, per breakpoint (base < 768px, md 768-1023, lg 1024+). */
export type CollapseLimits = { base: number; md: number; lg: number };

/** Responsive hide class for item `index` of a collapsed list (static strings so Tailwind sees them). */
export function collapseClass(index: number, expanded: boolean, limits: CollapseLimits) {
  if (expanded) return undefined;
  if (index >= limits.lg) return "hidden";
  if (index >= limits.md) return "max-lg:hidden";
  if (index >= limits.base) return "max-md:hidden";
  return undefined;
}

/**
 * SHOW ALL / SHOW LESS for a list collapsed with `collapseClass`. Hidden at breakpoints where the
 * whole list already fits, and keeps its own position on screen when collapsing.
 */
export function ShowAllToggle({
  total,
  limits,
  label,
  expanded,
  onToggle,
}: {
  total: number;
  limits: CollapseLimits;
  label: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const keepAnchored = useScrollAnchor();
  if (total <= limits.base) return null;

  return (
    <div
      className={cn(
        "mt-6 flex",
        total <= limits.md && "md:hidden",
        total <= limits.lg && "lg:hidden",
      )}
    >
      <Button
        ref={ref}
        type="button"
        variant="outline"
        aria-expanded={expanded}
        onClick={() => (expanded ? keepAnchored(ref.current, onToggle) : onToggle())}
        className="group h-11 w-full rounded-[2px] border-line bg-transparent px-6 hud-label font-normal text-foreground hover:border-primary/60 hover:bg-surface hover:text-foreground sm:w-auto"
      >
        <RollLabel text={expanded ? "SHOW LESS" : `${label} (${total})`} />
      </Button>
    </div>
  );
}
