import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { careerStartYear, experiences } from "@/data/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { useScrollAnchor } from "@/components/providers/SmoothScroll";

const INITIAL_VISIBLE_EXPERIENCES = 4;
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const archivedEntries = experiences.slice(INITIAL_VISIBLE_EXPERIENCES);
const archivedYears = archivedEntries.flatMap((entry) =>
  (entry.duration.match(/\b20\d\d\b/g) ?? []).map(Number),
);
const archivedMaxYear =
  archivedYears.length > 0 ? Math.max(...archivedYears) : careerStartYear;
const archivedCompanies = Array.from(
  new Set(archivedEntries.map((entry) => entry.companyName.toUpperCase())),
);

export function Experience() {
  const [showAll, setShowAll] = useState(false);
  const showAllRef = useRef<HTMLButtonElement>(null);
  const keepAnchored = useScrollAnchor();
  const reducedMotion = useReducedMotion();

  const visibleExperiences = showAll
    ? experiences
    : experiences.slice(0, INITIAL_VISIBLE_EXPERIENCES);
  const hiddenCount = experiences.length - INITIAL_VISIBLE_EXPERIENCES;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip py-20 md:flex md:min-h-svh md:flex-col md:justify-center md:py-22"
    >
      <div className="mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-16">
        {/* Header */}
        <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between md:pb-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-primary"
              />
              <DecodeText
                text="03 // EXPERIENCE"
                className="hud-label text-muted-foreground"
              />
            </div>

            <RevealText
              as="h2"
              id="experience-heading"
              text="EXPERIENCE."
              accentPeriod
              className="mt-3 font-display text-[clamp(2.8rem,12.5vw,4rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-foreground uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
            />
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              I&apos;ve worked across startups, mid-sized engineering teams, and
              independent freelance engagements since {careerStartYear}.
            </p>
            <p className="hud-label text-[10px] text-muted-foreground md:text-[11px]">
              LOG // SHOWING{" "}
              {String(visibleExperiences.length).padStart(2, "0")} OF{" "}
              {String(experiences.length).padStart(2, "0")} ENTRIES · CLICK ROW
              TO EXPAND
            </p>
          </div>
        </div>

        {/* Desktop log column header */}
        <div
          aria-hidden="true"
          className="hidden border-y border-line px-4 py-3 hud-label text-[10px] text-muted-foreground md:grid md:grid-cols-12 md:gap-4"
        >
          <span className="col-span-2">PERIOD</span>
          <span className="col-span-3">COMPANY</span>
          <span className="col-span-3">ROLE</span>
          <span className="col-span-3">STACK</span>
          <span className="col-span-1 text-right">DETAIL</span>
        </div>

        {/* Accordion log rows */}
        <Accordion
          type="single"
          collapsible
          defaultValue="exp-1"
          className="border-t border-line md:border-t-0"
        >
          {visibleExperiences.map((exp, index) => {
            const isExtra = index >= INITIAL_VISIBLE_EXPERIENCES;
            const staggerIndex = index - INITIAL_VISIBLE_EXPERIENCES;

            const row = (
              <AccordionItem
                key={`${exp.companyName}-${exp.duration}-${exp.jobTitle}`}
                value={`exp-${index}`}
                className="border-b border-line transition-colors data-[state=open]:border-b-primary/40 data-[state=open]:bg-surface/80 data-[state=open]:shadow-[inset_2px_0_0_0_var(--primary)]"
              >
                <AccordionTrigger className="group w-full px-3 py-4 text-left hover:no-underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:px-4 md:py-5 [&>svg:last-child]:hidden">
                  <div className="grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 md:grid-cols-12 md:items-center md:gap-4">
                    <span className="col-start-1 row-start-1 hud-label text-[11px] font-normal text-muted-foreground transition-colors group-data-[state=open]:text-primary md:col-span-2 md:col-start-auto md:row-start-auto">
                      {exp.duration}
                    </span>

                    <div className="col-span-2 md:col-span-3">
                      <span className="block font-display text-base font-medium text-foreground md:text-[17px]">
                        <ScrambleText text={exp.companyName} />
                      </span>
                      <span className="mt-0.5 block hud-label text-[10px] font-normal text-muted-foreground">
                        {exp.jobType}
                      </span>
                    </div>

                    <span className="col-span-2 text-sm font-normal text-foreground/90 md:col-span-3 md:text-[15px]">
                      {exp.jobTitle}
                    </span>

                    <div className="col-span-2 flex flex-wrap gap-1 pt-1 md:col-span-3 md:pt-0">
                      {exp.tech && exp.tech.length > 0 ? (
                        exp.tech.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="rounded-[2px] border-line bg-background/60 px-1.5 py-0.5 font-mono text-[9.5px] font-normal tracking-[0.06em] text-muted-foreground uppercase group-data-[state=open]:border-foreground/15 group-data-[state=open]:text-foreground/90"
                          >
                            {tech}
                          </Badge>
                        ))
                      ) : (
                        <span
                          aria-hidden="true"
                          className="hidden font-mono text-xs text-muted-foreground/40 md:inline"
                        >
                          —
                        </span>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="col-start-2 row-start-1 flex items-center justify-end font-mono text-sm text-muted-foreground transition-colors group-hover:text-foreground group-data-[state=open]:text-primary md:col-span-1 md:col-start-auto md:row-start-auto"
                    >
                      <span className="group-data-[state=open]:hidden">→</span>
                      <span className="hidden group-data-[state=open]:inline">
                        ↑
                      </span>
                    </span>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-3 pt-0 pb-5 md:px-4 md:pb-6">
                  <div className="md:grid md:grid-cols-12 md:gap-4">
                    <p className="text-sm leading-relaxed text-foreground/80 md:col-span-8 md:col-start-3 md:text-[15px] md:leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );

            if (!isExtra) {
              return row;
            }

            return (
              <m.div
                key={`stagger-${exp.companyName}-${exp.duration}-${exp.jobTitle}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reducedMotion
                    ? {
                        opacity: { duration: 0.2, delay: staggerIndex * 0.025 },
                        y: { duration: 0 },
                      }
                    : {
                        duration: 0.38,
                        delay: staggerIndex * 0.045,
                        ease: REVEAL_EASE,
                      }
                }
                className="motion-reduce:transform-none!"
              >
                {row}
              </m.div>
            );
          })}
        </Accordion>

        {/* Footer archive summary + Show All toggle */}
        {hiddenCount > 0 && (
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="hud-label text-[10px] leading-relaxed text-muted-foreground md:text-[11px]">
              {showAll ? (
                <>
                  SHOWING ALL {experiences.length} ENTRIES ({careerStartYear} -
                  PRESENT)
                </>
              ) : (
                <>
                  + {String(hiddenCount).padStart(2, "0")} ARCHIVED ENTRIES (
                  {careerStartYear} - {archivedMaxYear}) ·{" "}
                  {archivedCompanies.join(" · ")}
                </>
              )}
            </p>

            <Button
              type="button"
              variant="outline"
              ref={showAllRef}
              aria-expanded={showAll}
              onClick={() =>
                showAll
                  ? keepAnchored(showAllRef.current, () => setShowAll(false))
                  : setShowAll(true)
              }
              className="group h-11 w-full shrink-0 rounded-[2px] border-line bg-transparent px-6 hud-label font-normal text-foreground hover:border-primary/60 hover:bg-surface hover:text-foreground sm:w-auto"
            >
              <RollLabel
                text={showAll ? "SHOW LESS" : `SHOW ALL (${experiences.length})`}
              />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
