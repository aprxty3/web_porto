import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { yearsActive } from "@/data/content";
import type { ChapterId } from "@/lib/chapters";
import { cn } from "@/lib/utils";

export type NavLinkItem = {
  id: ChapterId;
  code: string;
  label: string;
};

export type MobileMenuProps = {
  links: readonly NavLinkItem[];
  activeChapterId: ChapterId;
  inverted?: boolean;
};

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({
  links,
  activeChapterId,
  inverted = false,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const { scrollToId } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const uptime = String(yearsActive()).padStart(2, "0");

  function handleNavigate(event: React.MouseEvent<HTMLAnchorElement>, id: ChapterId) {
    setOpen(false);
    // Off the home page the "/#id" href navigates there instead.
    if (!document.getElementById(id)) return;
    event.preventDefault();
    // Wait a tick for Radix Dialog to release body scroll lock before scrolling.
    window.setTimeout(() => {
      scrollToId(id);
    }, 60);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center gap-3 rounded-[2px] border px-3.5 py-2 hud-label transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            inverted
              ? "border-inverted-foreground/20 text-inverted-foreground hover:border-inverted-foreground/50 focus-visible:ring-offset-inverted-background"
              : "border-line text-foreground hover:border-foreground/30 focus-visible:ring-offset-background",
          )}
        >
          <span>MENU</span>
          <span
            aria-hidden="true"
            className="flex flex-col items-end gap-1"
          >
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-2.5 bg-primary" />
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="inset-0 flex h-dvh w-full max-w-none flex-col justify-between border-0 bg-background p-0 text-foreground sm:max-w-none [&>button]:hidden"
      >
        <SheetTitle className="sr-only">Site Navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Navigate to portfolio chapters.
        </SheetDescription>

        {/* Top bar */}
        <div className="flex h-16 items-center justify-between border-b border-line px-6">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hash link: scrolls on home, full load from sub-pages */}
          <a
            href="/#identity"
            onClick={(e) => handleNavigate(e, "identity")}
            className="inline-flex min-h-11 min-w-11 items-center font-display text-lg font-semibold tracking-tight text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            AP<span className="text-primary">.</span>
          </a>

          <SheetClose asChild>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-[2px] border border-line px-3.5 py-2 hud-label text-foreground transition-colors hover:border-primary/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>CLOSE</span>
              <X className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            </button>
          </SheetClose>
        </div>

        {/* Staggered links */}
        <nav aria-label="Mobile navigation" className="flex flex-1 items-center px-6">
          <ul className="flex w-full flex-col divide-y divide-line border-y border-line">
            {links.map((link, index) => {
              const isActive = activeChapterId === link.id;
              return (
                <m.li
                  key={link.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reducedMotion
                      ? {
                          opacity: { duration: 0.2, delay: index * 0.03 },
                          y: { duration: 0 },
                        }
                      : {
                          duration: 0.45,
                          delay: 0.08 + index * 0.06,
                          ease: REVEAL_EASE,
                        }
                  }
                  className="motion-reduce:transform-none!"
                >
                  <a
                    href={`/#${link.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleNavigate(e, link.id)}
                    className={cn(
                      "flex min-h-16 items-baseline justify-between py-4 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "text-primary"
                        : "text-foreground hover:text-primary",
                    )}
                  >
                    <span className="font-display text-4xl font-semibold uppercase tracking-[-0.03em]">
                      {link.label}
                    </span>
                    <span className="hud-label text-muted-foreground">
                      {link.code}
                    </span>
                  </a>
                </m.li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom metadata */}
        <div className="flex items-center justify-between border-t border-line px-6 py-5">
          <span className="inline-flex items-center gap-2 hud-label text-foreground">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-primary"
            />
            AVAILABLE FOR WORK
          </span>
          <span className="hud-label text-muted-foreground">
            UTC+07 · {uptime}Y
          </span>
        </div>
      </SheetContent>
    </Sheet>
  );
}
