import type { ReactNode } from "react";
import { CHAPTERS, type ChapterId } from "@/lib/chapters";
import { RollLabel } from "@/components/motion/RollLabel";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { useSound } from "@/components/providers/SoundProvider";
import { MobileMenu, type NavLinkItem } from "@/components/chrome/MobileMenu";
import { cn } from "@/lib/utils";

export type NavProps = {
  activeChapter: number;
  inverted?: boolean;
  right?: ReactNode;
};

const NAV_LINKS: readonly NavLinkItem[] = [
  { id: "discipline", code: "02", label: "ABOUT" },
  { id: "experience", code: "03", label: "EXPERIENCE" },
  { id: "work", code: "04", label: "PROJECTS" },
  { id: "services", code: "05", label: "SERVICES" },
  { id: "contact", code: "07", label: "CONTACT" },
];

export function Nav({ activeChapter, inverted = false, right }: NavProps) {
  const { scrollToId } = useSmoothScroll();
  const { tick } = useSound();
  const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, activeChapter));
  const activeChapterId: ChapterId = CHAPTERS[clamped]?.id ?? "identity";

  function handleAnchorClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    id: ChapterId,
  ) {
    // On sub-pages (e.g. /projects) the chapter is not on this page: let the "/#id" link navigate home.
    if (!document.getElementById(id)) return;
    event.preventDefault();
    scrollToId(id);
  }

  return (
    <header
      className={cn(
        "fixed top-2.5 right-2.5 left-2.5 z-40 h-14 border-b backdrop-blur-md transition-colors duration-300 md:top-4 md:right-4 md:left-4",
        inverted
          ? "border-inverted-foreground/15 bg-inverted-background/85 text-inverted-foreground"
          : "border-line bg-background/80 text-foreground",
      )}
    >
      {/* Equal side columns keep the links centred on the viewport regardless of side widths. */}
      <div className="flex h-full items-center justify-between px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-5 lg:px-8">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hash link: scrolls on home, full load from sub-pages */}
        <a
          href="/#identity"
          onClick={(e) => handleAnchorClick(e, "identity")}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-self-start font-display text-lg font-semibold tracking-tight transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
            inverted ? "text-inverted-foreground" : "text-foreground",
          )}
        >
          AP<span className="text-primary">.</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeChapterId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onMouseEnter={tick}
                    onClick={(e) => handleAnchorClick(e, link.id)}
                    className={cn(
                      "group inline-flex items-center py-2 hud-label transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? inverted
                          ? "text-inverted-foreground font-medium"
                          : "text-primary"
                        : inverted
                          ? "text-inverted-foreground/65 hover:text-inverted-foreground"
                          : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <RollLabel text={link.label} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop right area */}
        <div className="hidden items-center justify-self-end gap-3 md:flex lg:gap-6">
          {right}
          <span
            className={cn(
              "inline-flex items-center gap-2 hud-label transition-colors",
              inverted ? "text-inverted-foreground" : "text-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-primary"
            />
            <span className="lg:hidden">AVAILABLE</span>
            <span className="max-lg:hidden">AVAILABLE FOR WORK</span>
          </span>
        </div>

        {/* Mobile right area */}
        <div className="flex items-center gap-2 md:hidden">
          {right}
          <MobileMenu
            links={NAV_LINKS}
            activeChapterId={activeChapterId}
            inverted={inverted}
          />
        </div>
      </div>
    </header>
  );
}
