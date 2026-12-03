import { useRef } from "react";
import { heroStack, heroTagline } from "@/data/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { HeroScene } from "@/components/scene/HeroScene";

export function Identity() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToId } = useSmoothScroll();

  function handleScrollLink(
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) {
    event.preventDefault();
    scrollToId(targetId);
  }

  return (
    <section
      ref={sectionRef}
      id="identity"
      aria-labelledby="identity-heading"
      className="relative flex min-h-svh flex-col justify-between overflow-x-clip pt-20 pb-16 md:pt-28 md:pb-16"
    >
      {/* Mobile and narrow tablets stack the scene slot above hero copy; desktop layers it behind the text in clear zones */}
      <div
        data-hero-scene
        aria-hidden="true"
        className="relative z-0 h-[210px] w-full shrink-0 sm:h-[240px] md:h-[290px] lg:pointer-events-none lg:absolute lg:inset-0 lg:h-auto"
      >
        <HeroScene eventSourceRef={sectionRef} />
      </div>

      <div className="relative z-10 mx-auto flex w-full flex-1 flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-16">
        <div className="flex items-center justify-between gap-4 md:justify-start">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-primary"
            />
            <DecodeText
              text="HELLO, I'M"
              className="hud-label text-foreground/85"
            />
          </div>

          <div className="hidden items-center gap-4 md:inline-flex">
            <span aria-hidden="true" className="h-px w-14 bg-line" />
            <DecodeText
              text="ID // SOFTWARE & AI ENGINEER"
              durationMs={750}
              className="hud-label text-muted-foreground"
            />
          </div>

          <span className="inline-flex items-center gap-2 hud-label text-foreground md:hidden">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-primary"
            />
            AVAILABLE
          </span>
        </div>

        <RevealText
          as="h1"
          id="identity-heading"
          text="AJI PRASETYO."
          accentPeriod
          className="mt-4 font-display text-[clamp(3.15rem,14vw,4.5rem)] leading-[0.88] font-semibold tracking-[-0.04em] text-foreground uppercase md:mt-5 md:text-[clamp(4.75rem,9.4vw,9.25rem)]"
        />

        <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/90 sm:text-lg md:mt-7 md:text-xl">
          {heroTagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {heroStack.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="rounded-[2px] border-line bg-surface/80 px-3 py-1.5 hud-label text-[11px] font-normal text-foreground/90"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
          <Button
            asChild
            className="group h-12 w-full rounded-[2px] bg-primary px-7 hud-label font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto"
          >
            <a
              href="#work"
              onClick={(e) => handleScrollLink(e, "work")}
            >
              <RollLabel text="SEE THE WORK ↓" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            className="group h-12 w-full rounded-[2px] border-foreground/20 bg-transparent px-7 hud-label font-normal text-foreground hover:border-primary/60 hover:bg-surface/60 hover:text-foreground sm:w-auto"
          >
            <a
              href="#contact"
              onClick={(e) => handleScrollLink(e, "contact")}
            >
              <RollLabel text="GET IN TOUCH" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
