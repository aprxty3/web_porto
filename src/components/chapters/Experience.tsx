import NextLink from "next/link";
import {
  careerStartYear,
  experiences,
  type Experience as ExperienceEntry,
} from "@/data/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { collapseClass, type CollapseLimits } from "@/components/Collapse";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { cn } from "@/lib/utils";

// The home page shows the most recent roles; the full log lives on /experience.
const HOME_ENTRIES = 4;
const HOME_LIMITS: CollapseLimits = { base: 2, md: 4, lg: 4 };

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Accordion log of experience entries, shared by the home chapter and the /experience page. */
export function ExperienceLog({
  entries,
  limits,
}: {
  entries: readonly ExperienceEntry[];
  limits?: CollapseLimits;
}) {
  return (
    <>
      {/* Desktop log column header */}
      <div
        aria-hidden="true"
        className="border-line hud-label text-muted-foreground hidden border-y px-4 py-3 text-[10px] md:grid md:grid-cols-12 md:gap-4"
      >
        <span className="col-span-2">PERIOD</span>
        <span className="col-span-3">COMPANY</span>
        <span className="col-span-3">ROLE</span>
        <span className="col-span-3">STACK</span>
        <span className="col-span-1 text-right">DETAIL</span>
      </div>

      <Accordion
        type="single"
        collapsible
        defaultValue="exp-1"
        className="border-line border-t md:border-t-0"
      >
        {entries.map((exp, index) => (
          <AccordionItem
            key={`${exp.companyName}-${exp.duration}-${exp.jobTitle}`}
            value={`exp-${index}`}
            className={cn(
              "border-line data-[state=open]:border-b-primary/40 data-[state=open]:bg-surface/80 border-b transition-colors data-[state=open]:shadow-[inset_2px_0_0_0_var(--primary)]",
              limits && collapseClass(index, false, limits),
            )}
          >
            <AccordionTrigger className="group focus-visible:ring-ring w-full px-3 py-4 text-left hover:no-underline focus-visible:ring-2 focus-visible:outline-hidden focus-visible:ring-inset md:px-4 md:py-5 [&>svg:last-child]:hidden">
              <div className="grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 md:grid-cols-12 md:items-center md:gap-4">
                <span className="hud-label text-muted-foreground group-data-[state=open]:text-primary col-start-1 row-start-1 text-[11px] font-normal transition-colors md:col-span-2 md:col-start-auto md:row-start-auto">
                  {exp.duration}
                </span>

                <div className="col-span-2 md:col-span-3">
                  <span className="font-display text-foreground block text-base font-medium md:text-[17px]">
                    <ScrambleText text={exp.companyName} />
                  </span>
                  <span className="hud-label text-muted-foreground mt-0.5 block text-[10px] font-normal">
                    {exp.jobType}
                  </span>
                </div>

                <span className="text-foreground/90 col-span-2 text-sm font-normal md:col-span-3 md:text-[15px]">
                  {exp.jobTitle}
                </span>

                <div className="col-span-2 flex flex-wrap gap-1 pt-1 md:col-span-3 md:pt-0">
                  {exp.tech && exp.tech.length > 0 ? (
                    exp.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-line bg-background/60 text-muted-foreground group-data-[state=open]:border-foreground/15 group-data-[state=open]:text-foreground/90 rounded-[2px] px-1.5 py-0.5 font-mono text-[9.5px] font-normal tracking-[0.06em] uppercase"
                      >
                        {tech}
                      </Badge>
                    ))
                  ) : (
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground/40 hidden font-mono text-xs md:inline"
                    >
                      —
                    </span>
                  )}
                </div>

                <span
                  aria-hidden="true"
                  className="text-muted-foreground group-hover:text-foreground group-data-[state=open]:text-primary col-start-2 row-start-1 flex items-center justify-end font-mono text-sm transition-colors md:col-span-1 md:col-start-auto md:row-start-auto"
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
                <p className="text-foreground/80 text-sm leading-relaxed md:col-span-8 md:col-start-3 md:text-[15px] md:leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip py-20 md:flex md:min-h-svh md:flex-col md:justify-center md:py-22"
    >
      <div className="mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-16">
        <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between md:pb-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="bg-primary h-1.5 w-1.5 shrink-0"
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
              className="font-display text-foreground mt-3 text-[clamp(2.8rem,12.5vw,4rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
            />
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-muted-foreground text-sm leading-relaxed md:text-base">
              I&apos;ve worked across startups, mid-sized engineering teams, and
              independent freelance engagements since {careerStartYear}.
            </p>
            <p className="hud-label text-muted-foreground text-[10px] md:text-[11px]">
              LOG // LATEST ROLES · CLICK ROW TO EXPAND
            </p>
          </div>
        </div>

        <ExperienceLog
          entries={experiences.slice(0, HOME_ENTRIES)}
          limits={HOME_LIMITS}
        />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="hud-label text-muted-foreground text-[10px] md:text-[11px]">
            FULL LOG // {pad2(experiences.length)} ENTRIES SINCE{" "}
            {careerStartYear}
          </p>
          <Button
            asChild
            variant="outline"
            className="group border-line hud-label text-foreground hover:border-primary/60 hover:bg-surface hover:text-foreground h-11 w-full rounded-[2px] bg-transparent px-6 font-normal sm:w-auto"
          >
            <NextLink href="/experience">
              <RollLabel
                text={`VIEW FULL EXPERIENCE (${experiences.length}) →`}
              />
            </NextLink>
          </Button>
        </div>
      </div>
    </section>
  );
}
