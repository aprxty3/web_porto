import { useRef, useSyncExternalStore } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { heroStack, heroTagline } from "@/data/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { HeroScene } from "@/components/scene/HeroScene";

const DESKTOP_QUERY = "(min-width: 1024px)";
const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function Identity() {
  const pinRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToId } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );

  // Desktop pins the hero for the first ~40% of this range; smaller screens play it while scrolling out.
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end start"],
  });
  const span = isDesktop ? 0.4 : 0.6;
  const still = reducedMotion ? 0 : 1;
  const leftX = useTransform(
    scrollYProgress,
    [0, span],
    ["0vw", `${-18 * still}vw`],
  );
  const rightX = useTransform(
    scrollYProgress,
    [0, span],
    ["0vw", `${18 * still}vw`],
  );
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, span * 0.75],
    [1, reducedMotion ? 1 : 0],
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, span * 0.75],
    [0, -48 * still],
  );

  function handleScrollLink(
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) {
    event.preventDefault();
    scrollToId(targetId);
  }

  return (
    <div ref={pinRef} className="relative lg:h-[170vh] motion-reduce:lg:h-auto">
      <section
        ref={sectionRef}
        id="identity"
        aria-labelledby="identity-heading"
        className="relative flex min-h-svh flex-col justify-between overflow-x-clip pt-16 pb-10 sm:pt-20 sm:pb-16 md:pt-28 md:pb-16 lg:sticky lg:top-0 lg:h-svh motion-reduce:lg:static motion-reduce:lg:h-auto"
      >
        {/* Mobile and narrow tablets stack the scene slot above hero copy; desktop layers it behind the text in clear zones */}
        <div
          data-hero-scene
          aria-hidden="true"
          className="relative z-0 h-[clamp(180px,32svh,260px)] w-full shrink-0 sm:h-[300px] md:h-[340px] lg:pointer-events-none lg:absolute lg:inset-0 lg:h-auto"
        >
          <HeroScene eventSourceRef={sectionRef} />
        </div>

        <div className="relative z-10 mx-auto flex w-full flex-1 flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-16">
          <div className="flex items-center justify-between gap-4 md:justify-start">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="bg-primary h-1.5 w-1.5 shrink-0"
              />
              <DecodeText
                text="HELLO, I'M"
                className="hud-label text-foreground/85"
              />
            </div>

            <div className="hidden items-center gap-4 md:inline-flex">
              <span aria-hidden="true" className="bg-line h-px w-14" />
              <DecodeText
                text="ID // SOFTWARE & AI ENGINEER"
                durationMs={750}
                className="hud-label text-muted-foreground"
              />
            </div>

            <span className="hud-label text-foreground inline-flex items-center gap-2 md:hidden">
              <span
                aria-hidden="true"
                className="bg-primary h-1.5 w-1.5 rounded-full"
              />
              AVAILABLE
            </span>
          </div>

          <h1
            id="identity-heading"
            className="font-display text-foreground mt-4 text-[clamp(3.15rem,14vw,4.5rem)] leading-[0.88] font-semibold tracking-[-0.04em] uppercase md:mt-5 md:text-[clamp(4.75rem,9.4vw,9.25rem)]"
          >
            <m.span
              style={{ x: leftX }}
              className="inline-block will-change-transform"
            >
              <RevealText as="span" text="AJI" className="inline-block" />
            </m.span>{" "}
            <m.span
              style={{ x: rightX }}
              className="inline-block will-change-transform"
            >
              <RevealText
                as="span"
                text="PRASETYO."
                accentPeriod
                delay={0.06}
                className="inline-block"
              />
            </m.span>
          </h1>

          <m.div style={{ opacity: copyOpacity, y: copyY }}>
            <p className="text-foreground/90 mt-4 max-w-xl sm:mt-6 text-base leading-relaxed sm:text-lg md:mt-7 md:text-xl">
              {heroTagline}
            </p>

            <div className="mt-4 flex flex-wrap sm:mt-6 items-center gap-2">
              {heroStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="border-line bg-surface/80 hud-label text-foreground/90 rounded-[2px] px-2.5 py-1 text-[10px] font-normal sm:px-3 sm:py-1.5 sm:text-[11px]"
                >
                  {tech}
                </Badge>
              ))}
            </div>

            {/* Side by side even on small phones so both actions stay above the fold. */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:items-center sm:gap-3.5">
              <Button
                asChild
                className="group bg-primary hud-label text-primary-foreground hover:bg-primary/90 h-12 w-full rounded-[2px] px-3 font-medium sm:w-auto sm:px-7"
              >
                <a href="#work" onClick={(e) => handleScrollLink(e, "work")}>
                  <RollLabel text="SEE THE WORK ↓" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="group border-foreground/20 hud-label text-foreground hover:border-primary/60 hover:bg-surface/60 hover:text-foreground h-12 w-full rounded-[2px] bg-transparent px-3 font-normal sm:w-auto sm:px-7"
              >
                <a
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, "contact")}
                >
                  <RollLabel text="GET IN TOUCH" />
                </a>
              </Button>
            </div>
          </m.div>
        </div>
      </section>
    </div>
  );
}
