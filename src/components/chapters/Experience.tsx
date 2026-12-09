import NextLink from "next/link";
import { careerStartYear, experiences } from "@/data/content";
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
import { groupExperiences, type ExperienceGroup } from "@/lib/experience";
import { cn } from "@/lib/utils";

/** Experience log grouped per company; a company with several roles is one entry. */
export const experienceGroups = groupExperiences(experiences);
export const experienceSummary = `${experienceGroups.length} ORGANIZATIONS`;

// The home page shows the most recent companies; the full log lives on /experience.
const HOME_ENTRIES = 4;
const HOME_LIMITS: CollapseLimits = { base: 2, md: 4, lg: 4 };

const unique = <T,>(items: T[]) => [...new Set(items)];

// Collapsed rows show a few stack tags; open multi-role rows list them per role instead.
const ROW_TAGS = 3;

const TAG_CLASS =
  "border-line bg-background/60 text-muted-foreground rounded-[2px] px-1.5 py-0.5 font-mono text-[9.5px] font-normal tracking-[0.06em] uppercase";

/** Date range that only breaks at the dash: one line on phones, start and end stacked from md up. */
function Period({ value }: { value: string }) {
  const [start, end] = value.split(" - ");
  return (
    <>
      <span className="whitespace-nowrap md:block">{start}</span>
      {end && <span className="whitespace-nowrap md:block"> – {end}</span>}
    </>
  );
}

function TagList({
  terms,
  className,
}: {
  terms: string[];
  className?: string;
}) {
  return (
    <span className={cn("flex flex-wrap gap-1", className)}>
      {terms.map((term) => (
        <Badge key={term} variant="outline" className={TAG_CLASS}>
          {term}
        </Badge>
      ))}
    </span>
  );
}

/** Accordion log of experience entries, shared by the home chapter and the /experience page. */
export function ExperienceLog({
  groups,
  limits,
}: {
  groups: readonly ExperienceGroup[];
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
        {groups.map((group, index) => {
          const multi = group.roles.length > 1;
          const jobTypes = unique(group.roles.map((r) => r.jobType)).join(
            " · ",
          );
          const tech = unique(group.roles.flatMap((r) => r.tech ?? []));
          const hiddenTags = tech.length - ROW_TAGS;

          return (
            <AccordionItem
              key={`${group.companyName}-${group.period}`}
              value={`exp-${index}`}
              className={cn(
                "border-line data-[state=open]:border-b-primary/40 data-[state=open]:bg-surface/80 border-b transition-colors data-[state=open]:shadow-[inset_2px_0_0_0_var(--primary)]",
                limits && collapseClass(index, false, limits),
              )}
            >
              <AccordionTrigger className="group focus-visible:ring-ring w-full px-3 py-4 text-left hover:no-underline focus-visible:ring-2 focus-visible:outline-hidden focus-visible:ring-inset md:px-4 md:py-5 [&>svg:last-child]:hidden">
                <span className="grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 md:grid-cols-12 md:gap-4">
                  <span className="hud-label text-muted-foreground group-data-[state=open]:text-primary col-start-1 row-start-1 text-[11px] leading-[22px] font-normal tabular-nums transition-colors md:col-span-2 md:col-start-auto md:row-start-auto">
                    <Period value={group.period} />
                  </span>

                  <span className="col-span-2 block md:col-span-3">
                    <span className="font-display text-foreground block text-base leading-[22px] font-medium md:text-[17px]">
                      <ScrambleText text={group.companyName} />
                    </span>
                    <span className="hud-label text-muted-foreground mt-1 block text-[10px] font-normal">
                      {multi ? `${group.roles.length} ROLES` : jobTypes}
                    </span>
                  </span>

                  {/* Multi-role rows hide their title and stack summary when open: the per-role list below repeats both. */}
                  <span
                    className={cn(
                      "col-span-2 flex flex-col md:col-span-3",
                      multi && "group-data-[state=open]:hidden",
                    )}
                  >
                    {group.roles.map((r, roleIndex) => (
                      <span
                        key={`${r.jobTitle}-${r.duration}`}
                        className={cn(
                          "block text-sm leading-[22px] font-normal md:text-[15px]",
                          roleIndex === 0
                            ? "text-foreground/90"
                            : "text-muted-foreground",
                        )}
                      >
                        {r.jobTitle}
                      </span>
                    ))}
                  </span>

                  <span
                    className={cn(
                      "col-span-2 block md:col-span-3 md:pt-px",
                      multi && "group-data-[state=open]:hidden",
                    )}
                  >
                    {tech.length > 0 ? (
                      <TagList
                        terms={[
                          ...tech.slice(0, ROW_TAGS),
                          ...(hiddenTags > 0 ? [`+${hiddenTags}`] : []),
                        ]}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/40 hidden font-mono text-xs leading-5 md:block"
                      >
                        —
                      </span>
                    )}
                  </span>

                  <span
                    aria-hidden="true"
                    className="text-muted-foreground group-hover:text-foreground group-data-[state=open]:text-primary col-start-2 row-start-1 text-right font-mono text-sm leading-[22px] transition-colors md:col-span-1 md:col-start-12 md:row-start-auto"
                  >
                    <span className="group-data-[state=open]:hidden">→</span>
                    <span className="hidden group-data-[state=open]:inline">
                      ↑
                    </span>
                  </span>
                </span>
              </AccordionTrigger>

              <AccordionContent className="px-3 pt-0 pb-6 md:px-4 md:pb-7">
                <div className="md:grid md:grid-cols-12 md:gap-4">
                  {multi ? (
                    <ol className="border-line relative space-y-7 border-l pl-5 md:col-span-8 md:col-start-3">
                      {group.roles.map((r) => (
                        <li
                          key={`${r.jobTitle}-${r.duration}`}
                          className="relative"
                        >
                          <span
                            aria-hidden="true"
                            className="bg-primary absolute top-[0.45em] -left-[calc(1.25rem+3.5px)] size-1.5"
                          />
                          <h4 className="font-display text-foreground text-[15px] leading-snug font-medium md:text-base">
                            {r.jobTitle}
                          </h4>
                          <p className="hud-label text-muted-foreground mt-1 text-[10px] tabular-nums">
                            {r.duration.replace(" - ", " – ")} · {r.jobType}
                          </p>
                          <p className="text-foreground/80 mt-3 max-w-[65ch] text-sm leading-relaxed md:text-[15px]">
                            {r.description}
                          </p>
                          {r.tech && r.tech.length > 0 && (
                            <TagList terms={r.tech} className="mt-3" />
                          )}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-foreground/80 max-w-[65ch] text-sm leading-relaxed md:col-span-8 md:col-start-3 md:text-[15px]">
                      {group.roles[0]?.description}
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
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
              I&apos;ve worked with startups, mid-sized engineering teams and
              freelance clients since {careerStartYear}.
            </p>
            <p className="hud-label text-muted-foreground text-[10px] md:text-[11px]">
              LOG // LATEST 4 · OPEN A ROW FOR DETAILS
            </p>
          </div>
        </div>

        <ExperienceLog
          groups={experienceGroups.slice(0, HOME_ENTRIES)}
          limits={HOME_LIMITS}
        />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="hud-label text-muted-foreground text-[10px] md:text-[11px]">
            FULL LOG // {experienceSummary}
          </p>
          <Button
            asChild
            variant="outline"
            className="group border-line hud-label text-foreground hover:border-primary/60 hover:bg-surface hover:text-foreground h-11 w-full rounded-[2px] bg-transparent px-6 font-normal sm:w-auto"
          >
            <NextLink href="/experience">
              <RollLabel text="VIEW FULL EXPERIENCE →" />
            </NextLink>
          </Button>
        </div>
      </div>
    </section>
  );
}
