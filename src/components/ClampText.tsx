import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Paragraph clamped to 4 lines with a MORE / LESS disclosure button. The button only appears when
 * the text actually overflows, and the full text stays in the DOM for screen readers.
 */
export function ClampText({ text, className }: { text: string; className?: string }) {
  const id = useId();
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    const measure = () => setOverflows(el.scrollHeight - el.clientHeight > 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded, text]);

  return (
    <div>
      <p id={id} ref={ref} className={cn(className, !expanded && "line-clamp-4")}>
        {text}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 hud-label text-[10.5px] text-primary transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:min-h-8"
        >
          {expanded ? "LESS ↑" : "MORE ↓"}
        </button>
      )}
    </div>
  );
}
