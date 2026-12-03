import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import {
  games,
  personalProjects,
  workProjects,
  type Link,
  type Project,
} from "@/data/content";
import {
  formatLinkHost,
  linkCaption,
  primaryLink,
  splitWork,
} from "@/lib/projects";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import {
  useScrollAnchor,
  useSmoothScroll,
} from "@/components/providers/SmoothScroll";
import { ClampText } from "@/components/ClampText";
import { DecodeIn } from "@/components/motion/DecodeIn";
import { ScrambleText } from "@/components/motion/ScrambleText";
import {
  CursorPreview,
  type PreviewItem,
} from "@/components/motion/CursorPreview";
import { useSound } from "@/components/providers/SoundProvider";

// Collapsed card grids show 6 cards on 3-column desktop and 4 on 2-column tablet / 1-column mobile.
const GRID_COLLAPSED_DESKTOP = 6;
const GRID_COLLAPSED_COMPACT = 4;
const INDEX_STRIP_COUNT = 6;
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const { featured: FEATURED_PROJECTS, rest: REST_WORK_PROJECTS } =
  splitWork(workProjects);

const WORK_INDEX_BY_TITLE = new Map(
  workProjects.map((project, index) => [project.title, index]),
);

const INDEX_STRIP_ITEMS = workProjects.slice(0, INDEX_STRIP_COUNT);

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function workItemId(index: number): string {
  return `work-item-${index}`;
}

type CardItem = {
  title: string;
  company?: string;
  description: string;
  tech?: string[];
  image?: string;
  links: Link[];
  status?: string;
};

function FeaturedWorkBlock({
  project,
  figureNumber,
  workIndex,
  totalWork,
  reversed,
}: {
  project: Project;
  figureNumber: number;
  workIndex: number;
  totalWork: number;
  reversed: boolean;
}) {
  const figureRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0]);
  const primary = primaryLink(project);

  return (
    <article
      id={workItemId(workIndex)}
      data-work-index={workIndex}
      className="border-line grid scroll-mt-24 grid-cols-1 items-start gap-7 border-b py-8 sm:py-10 md:grid-cols-12 md:gap-8 lg:items-center lg:gap-12 lg:py-14"
    >
      {/* Figure column: first on mobile, alternates from tablet up */}
      <div
        className={cn(
          "order-1 md:col-span-6 lg:col-span-7",
          reversed ? "md:order-1" : "md:order-2",
        )}
      >
        <div className="mb-2.5 flex items-center justify-between gap-4">
          <span className="hud-label text-foreground/85 text-[11px]">
            FIG. {pad2(figureNumber)} — {project.title}
          </span>
          <span className="hud-label text-muted-foreground text-[10px]">
            16:9
          </span>
        </div>

        <div
          ref={figureRef}
          className="border-line bg-surface overflow-hidden rounded-[2px] border p-2 sm:p-3"
        >
          {project.image ? (
            <div className="bg-background relative aspect-video w-full overflow-hidden">
              <m.div
                style={{ y: imageY, scale: imageScale }}
                className="relative h-full w-full will-change-transform motion-reduce:transform-none!"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 767px) 100vw, 58vw"
                  className="object-cover object-top"
                />
              </m.div>
            </div>
          ) : (
            <div className="bg-background hud-label text-muted-foreground flex aspect-video w-full items-center justify-center">
              NO PREVIEW
            </div>
          )}
        </div>
      </div>

      {/* Metadata & copy column */}
      <div
        className={cn(
          "order-2 flex flex-col md:col-span-6 lg:col-span-5",
          reversed ? "md:order-2" : "md:order-1",
        )}
      >
        <div className="hud-label flex flex-wrap items-center gap-2.5 text-[11px]">
          <span className="text-foreground">
            {pad2(workIndex + 1)}{" "}
            <span className="text-muted-foreground">/ {pad2(totalWork)}</span>
          </span>
          {project.status && (
            <>
              <span
                aria-hidden="true"
                className="bg-primary h-1.5 w-1.5 shrink-0"
              />
              <span className="text-primary">{project.status}</span>
            </>
          )}
        </div>

        <h3 className="font-display text-foreground mt-3 text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.94] font-semibold tracking-[-0.03em] uppercase">
          <ScrambleText text={project.title} />
        </h3>

        <dl className="divide-line border-line mt-6 divide-y border-y">
          {project.company && (
            <div className="grid grid-cols-[84px_1fr] gap-3 py-2.5 sm:grid-cols-[96px_1fr]">
              <dt className="hud-label text-muted-foreground text-[10px]">
                COMPANY
              </dt>
              <dd className="hud-label text-foreground/90 text-[11px]">
                {project.company}
              </dd>
            </div>
          )}

          {project.tech.length > 0 && (
            <div className="grid grid-cols-[84px_1fr] gap-3 py-2.5 sm:grid-cols-[96px_1fr]">
              <dt className="hud-label text-muted-foreground text-[10px]">
                STACK
              </dt>
              <dd className="hud-label text-foreground/90 text-[11px] leading-relaxed">
                {project.tech.join(" · ")}
              </dd>
            </div>
          )}

          <div className="grid grid-cols-[84px_1fr] gap-3 py-2.5 sm:grid-cols-[96px_1fr]">
            <dt className="hud-label text-muted-foreground text-[10px]">
              LINKS
            </dt>
            <dd className="hud-label flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
              {project.links.length > 0 ? (
                project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-foreground focus-visible:ring-ring inline-flex min-h-11 items-center gap-1 transition-colors focus-visible:ring-2 focus-visible:outline-hidden md:min-h-0"
                  >
                    <span>{formatLinkHost(link.href)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))
              ) : (
                <span className="text-muted-foreground">NO PUBLIC LINK</span>
              )}
            </dd>
          </div>
        </dl>

        <ClampText
          text={project.description}
          className="text-foreground/80 mt-6 text-sm leading-relaxed sm:text-[15px]"
        />

        {primary && (
          <div className="mt-7">
            <Button
              asChild
              variant="outline"
              className="group border-line hud-label text-foreground hover:border-primary/60 hover:bg-surface hover:text-foreground h-11 w-full rounded-[2px] bg-transparent px-6 font-normal sm:w-auto"
            >
              <a href={primary.href} target="_blank" rel="noopener noreferrer">
                <RollLabel text="VIEW PROJECT →" />
              </a>
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

function collapsedCardClass(index: number, expanded: boolean) {
  return !expanded && index >= GRID_COLLAPSED_COMPACT
    ? "max-lg:hidden"
    : undefined;
}

function CountByBreakpoint({
  compact,
  desktop,
}: {
  compact: number;
  desktop: number;
}) {
  return (
    <>
      <span className="lg:hidden">{pad2(compact)}</span>
      <span className="max-lg:hidden">{pad2(desktop)}</span>
    </>
  );
}

function GridToggle({
  total,
  noun,
  buttonLabel,
  expanded,
  onToggle,
}: {
  total: number;
  noun: string;
  buttonLabel: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const keepAnchored = useScrollAnchor();

  if (total <= GRID_COLLAPSED_COMPACT) return null;

  return (
    <div
      className={cn(
        "border-line mt-7 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between",
        total <= GRID_COLLAPSED_DESKTOP && "lg:hidden",
      )}
    >
      <p className="hud-label text-muted-foreground text-[10px] leading-relaxed md:text-[11px]">
        {expanded ? (
          <>
            SHOWING ALL {pad2(total)} {noun}
          </>
        ) : (
          <>
            +{" "}
            <CountByBreakpoint
              compact={total - GRID_COLLAPSED_COMPACT}
              desktop={Math.max(0, total - GRID_COLLAPSED_DESKTOP)}
            />{" "}
            MORE {noun}
          </>
        )}
      </p>

      <Button
        type="button"
        variant="outline"
        ref={anchorRef}
        aria-expanded={expanded}
        onClick={() =>
          expanded ? keepAnchored(anchorRef.current, onToggle) : onToggle()
        }
        className="group border-line hud-label text-foreground hover:border-primary/60 hover:bg-surface hover:text-foreground h-11 w-full shrink-0 rounded-[2px] bg-transparent px-6 font-normal sm:w-auto"
      >
        <RollLabel text={expanded ? "SHOW LESS" : buttonLabel} />
      </Button>
    </div>
  );
}

function ProjectCard({
  item,
  indexLabel,
  showTech = true,
  id,
  workIndex,
  className,
}: {
  item: CardItem;
  indexLabel: string;
  showTech?: boolean;
  id?: string;
  workIndex?: number;
  className?: string;
}) {
  const primary = primaryLink(item);
  const caption = linkCaption(item);
  const extraLinks = item.links.slice(1);

  return (
    <Card
      id={id}
      data-work-index={workIndex}
      className={cn(
        "group border-line bg-surface/65 hover:border-primary/45 flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[2px] shadow-none transition-colors",
        className,
      )}
    >
      <div className="hud-label flex items-center justify-between gap-2 px-4 py-2.5 text-[10px]">
        <span className="text-muted-foreground">{indexLabel}</span>
        {item.status && (
          <span className="text-muted-foreground">{item.status}</span>
        )}
      </div>

      <div className="border-line bg-background relative aspect-video w-full overflow-hidden border-y">
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="hud-label text-muted-foreground flex h-full w-full items-center justify-center">
            NO PREVIEW
          </div>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-foreground text-lg leading-snug font-semibold">
          <ScrambleText text={item.title} />
        </h3>

        {item.company && (
          <p className="hud-label text-muted-foreground mt-1 text-[10px]">
            {item.company}
          </p>
        )}

        <div className="mt-3">
          <ClampText
            text={item.description}
            className="text-muted-foreground text-sm leading-relaxed"
          />
        </div>

        {/* mt-auto pins the tag row to the card bottom so rows line up across the grid. */}
        {showTech && item.tech && item.tech.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {item.tech.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-line bg-background/60 text-muted-foreground rounded-[2px] px-2 py-0.5 font-mono text-[9.5px] font-normal tracking-[0.06em] uppercase"
              >
                <ScrambleText text={tech} />
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="border-line mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t px-4 py-1.5 sm:px-5 md:gap-y-2 md:py-3">
        {primary ? (
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hud-label text-primary hover:text-foreground focus-visible:ring-ring inline-flex min-h-11 items-center gap-1.5 text-[10.5px] transition-colors focus-visible:ring-2 focus-visible:outline-hidden md:min-h-8"
          >
            <span>{caption}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="hud-label text-muted-foreground inline-flex min-h-11 items-center text-[10.5px] md:min-h-8">
            {caption}
          </span>
        )}

        {extraLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {extraLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-label text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex min-h-11 items-center gap-1 text-[10px] transition-colors focus-visible:ring-2 focus-visible:outline-hidden md:min-h-8"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}

export function Work() {
  const [activeTab, setActiveTab] = useState("work");
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
  const [showAllWork, setShowAllWork] = useState(false);
  const [showAllPersonal, setShowAllPersonal] = useState(false);
  const [preview, setPreview] = useState<PreviewItem | null>(null);
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollToId } = useSmoothScroll();
  const { tick } = useSound();

  const visibleRestWork = showAllWork
    ? REST_WORK_PROJECTS
    : REST_WORK_PROJECTS.slice(0, GRID_COLLAPSED_DESKTOP);
  const visiblePersonal = showAllPersonal
    ? personalProjects
    : personalProjects.slice(0, GRID_COLLAPSED_DESKTOP);

  useEffect(() => {
    if (activeTab !== "work") return;

    const updateActiveWork = () => {
      const root = sectionRef.current;
      if (!root) return;
      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>("[data-work-index]"),
      );
      if (nodes.length === 0) return;

      const triggerY = window.innerHeight * 0.4;
      let current = Number(nodes[0]?.dataset.workIndex ?? 0);

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = Number(node.dataset.workIndex ?? current);
        }
      }

      setActiveWorkIndex(current);
    };

    updateActiveWork();
    window.addEventListener("scroll", updateActiveWork, { passive: true });
    window.addEventListener("resize", updateActiveWork);

    return () => {
      window.removeEventListener("scroll", updateActiveWork);
      window.removeEventListener("resize", updateActiveWork);
    };
  }, [activeTab, showAllWork]);

  function handleTabChange(nextTab: string) {
    tick();
    setHasSwitchedTab(true);
    setActiveTab(nextTab);
  }

  function handleIndexClick(targetIndex: number) {
    const id = workItemId(targetIndex);
    const element = document.getElementById(id);
    // offsetParent is null when the card is hidden by the compact (tablet/mobile) collapse.
    if (element && element.offsetParent !== null) {
      scrollToId(id);
      return;
    }

    // Target card is collapsed behind SHOW ALL; expand first, then scroll.
    setShowAllWork(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToId(id);
      });
    });
  }

  function handleMoreWorkStripClick() {
    if (!showAllWork) {
      setShowAllWork(true);
    }
    window.requestAnimationFrame(() => {
      scrollToId("work-compact-grid");
    });
  }

  const tabTransition = reducedMotion
    ? { opacity: { duration: 0.18 }, y: { duration: 0 } }
    : { duration: 0.28, ease: REVEAL_EASE };

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-x-clip py-20 md:py-24"
    >
      <div className="mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-16">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          {/* Header */}
          <div className="flex flex-col gap-6 pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="bg-primary h-1.5 w-1.5 shrink-0"
                />
                <DecodeText
                  text="04 // PROJECTS"
                  className="hud-label text-muted-foreground"
                />
              </div>

              <RevealText
                as="h2"
                id="work-heading"
                text={"SELECTED\nWORK."}
                accentPeriod
                className="font-display text-foreground mt-3 text-[clamp(2.8rem,12.5vw,4.25rem)] leading-[0.88] font-semibold tracking-[-0.04em] uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
              />
            </div>

            <div className="flex w-full flex-col gap-5 lg:w-auto lg:max-w-xl lg:items-start">
              <p className="text-muted-foreground max-w-lg text-sm leading-relaxed md:text-base">
                Production software across mobile apps, backend APIs, and AI
                engineering.
              </p>

              <TabsList className="border-line bg-surface/70 grid h-auto w-full grid-cols-3 rounded-[2px] border p-1 lg:inline-flex lg:w-auto">
                <TabsTrigger
                  value="work"
                  className="hud-label text-muted-foreground hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-h-11 gap-1.5 rounded-[2px] px-3 py-2 text-[10.5px] font-medium transition-colors data-[state=active]:shadow-none sm:px-4"
                >
                  <span>WORK</span>
                  <span>{pad2(workProjects.length)}</span>
                </TabsTrigger>
                <TabsTrigger
                  value="personal"
                  className="hud-label text-muted-foreground hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-h-11 gap-1.5 rounded-[2px] px-2.5 py-2 text-[10.5px] font-medium transition-colors data-[state=active]:shadow-none sm:px-4"
                >
                  <span className="hidden sm:inline">
                    PERSONAL &amp; OPEN SOURCE
                  </span>
                  <span className="sm:hidden">OSS</span>
                  <span>{pad2(personalProjects.length)}</span>
                </TabsTrigger>
                <TabsTrigger
                  value="games"
                  className="hud-label text-muted-foreground hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-h-11 gap-1.5 rounded-[2px] px-3 py-2 text-[10.5px] font-medium transition-colors data-[state=active]:shadow-none sm:px-4"
                >
                  <span>GAMES</span>
                  <span>{pad2(games.length)}</span>
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* WORK TAB */}
          <TabsContent value="work" className="mt-0 focus-visible:ring-0">
            <DecodeIn>
              <m.div
                key="tab-work"
                initial={hasSwitchedTab ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={tabTransition}
                className="motion-reduce:transform-none!"
              >
                {/* Numbered index strip (WORK only, desktop/tablet) */}
                <nav
                  aria-label="Work project index"
                  className="border-line hidden items-center justify-between gap-4 border-y py-3.5 md:flex"
                >
                  {/* Three columns on tablet so titles are not truncated to a letter; one row on desktop. */}
                  <div className="grid min-w-0 flex-1 grid-cols-3 gap-x-4 gap-y-1 pr-4 lg:flex lg:items-center lg:justify-between lg:gap-6 lg:pr-8">
                    {INDEX_STRIP_ITEMS.map((project, index) => {
                      const isActive = activeWorkIndex === index;
                      return (
                        <button
                          key={project.title}
                          type="button"
                          onClick={() => handleIndexClick(index)}
                          onPointerEnter={() => setPreview(project)}
                          onPointerLeave={() => setPreview(null)}
                          title={project.title}
                          className={cn(
                            "hud-label focus-visible:ring-ring inline-flex min-w-0 items-center gap-2 py-1 text-[10.5px] transition-colors focus-visible:ring-2 focus-visible:outline-hidden",
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <span
                            className={cn(
                              "shrink-0",
                              isActive
                                ? "text-primary"
                                : "text-muted-foreground",
                            )}
                          >
                            {pad2(index + 1)}
                          </span>
                          <span className="max-w-[20ch] truncate">
                            {project.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {workProjects.length > INDEX_STRIP_COUNT && (
                    <button
                      type="button"
                      onClick={handleMoreWorkStripClick}
                      className="hud-label text-muted-foreground hover:text-primary focus-visible:ring-ring shrink-0 py-1 text-[10.5px] transition-colors focus-visible:ring-2 focus-visible:outline-hidden"
                    >
                      +{pad2(workProjects.length - INDEX_STRIP_COUNT)} MORE WORK
                    </button>
                  )}
                </nav>

                {/* Two featured blocks */}
                <div>
                  {FEATURED_PROJECTS.map((project, index) => {
                    const workIndex =
                      WORK_INDEX_BY_TITLE.get(project.title) ?? index;
                    return (
                      <FeaturedWorkBlock
                        key={project.title}
                        project={project}
                        figureNumber={index + 1}
                        workIndex={workIndex}
                        totalWork={workProjects.length}
                        reversed={index % 2 === 1}
                      />
                    );
                  })}
                </div>

                {/* Compact grid for remaining work */}
                <div
                  id="work-compact-grid"
                  className="scroll-mt-24 pt-12 md:pt-14"
                >
                  <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="bg-primary h-1.5 w-1.5 shrink-0"
                      />
                      <span className="hud-label text-foreground/85 text-[11px]">
                        MORE WORK PROJECTS // COMPACT GRID
                      </span>
                    </div>
                    <span className="hud-label text-muted-foreground text-[10px]">
                      SHOWING{" "}
                      {showAllWork ? (
                        pad2(REST_WORK_PROJECTS.length)
                      ) : (
                        <CountByBreakpoint
                          compact={Math.min(
                            GRID_COLLAPSED_COMPACT,
                            REST_WORK_PROJECTS.length,
                          )}
                          desktop={Math.min(
                            GRID_COLLAPSED_DESKTOP,
                            REST_WORK_PROJECTS.length,
                          )}
                        />
                      )}{" "}
                      OF {pad2(REST_WORK_PROJECTS.length)} REMAINING
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {visibleRestWork.map((project, idx) => {
                      const workIndex =
                        WORK_INDEX_BY_TITLE.get(project.title) ?? idx;
                      const isExtra = idx >= GRID_COLLAPSED_DESKTOP;
                      const card = (
                        <ProjectCard
                          key={project.title}
                          id={workItemId(workIndex)}
                          workIndex={workIndex}
                          item={project}
                          indexLabel={`${pad2(workIndex + 1)} / ${pad2(workProjects.length)}`}
                          className={collapsedCardClass(idx, showAllWork)}
                        />
                      );

                      if (!isExtra) {
                        return card;
                      }

                      const staggerIdx = idx - GRID_COLLAPSED_DESKTOP;
                      return (
                        <m.div
                          key={`extra-${project.title}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={
                            reducedMotion
                              ? {
                                  opacity: {
                                    duration: 0.2,
                                    delay: staggerIdx * 0.02,
                                  },
                                  y: { duration: 0 },
                                }
                              : {
                                  duration: 0.35,
                                  delay: staggerIdx * 0.04,
                                  ease: REVEAL_EASE,
                                }
                          }
                          className="h-full motion-reduce:transform-none!"
                        >
                          {card}
                        </m.div>
                      );
                    })}
                  </div>

                  <GridToggle
                    total={REST_WORK_PROJECTS.length}
                    noun="WORK PROJECTS"
                    buttonLabel={`SHOW ALL WORK (${workProjects.length})`}
                    expanded={showAllWork}
                    onToggle={() => setShowAllWork((prev) => !prev)}
                  />
                </div>
              </m.div>
            </DecodeIn>
          </TabsContent>

          {/* PERSONAL & OPEN SOURCE TAB */}
          <TabsContent value="personal" className="mt-0 focus-visible:ring-0">
            <DecodeIn>
              <m.div
                key="tab-personal"
                initial={hasSwitchedTab ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={tabTransition}
                className="border-line border-t pt-8 motion-reduce:transform-none!"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="bg-primary h-1.5 w-1.5 shrink-0"
                    />
                    <span className="hud-label text-foreground/85 text-[11px]">
                      PERSONAL &amp; OPEN SOURCE
                    </span>
                  </div>
                  <span className="hud-label text-muted-foreground text-[10px]">
                    {pad2(personalProjects.length)} PROJECTS
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visiblePersonal.map((project, index) => (
                    <ProjectCard
                      key={project.title}
                      item={project}
                      indexLabel={`${pad2(index + 1)} / ${pad2(personalProjects.length)}`}
                      className={collapsedCardClass(index, showAllPersonal)}
                    />
                  ))}
                </div>

                <GridToggle
                  total={personalProjects.length}
                  noun="PROJECTS"
                  buttonLabel={`SHOW ALL PROJECTS (${personalProjects.length})`}
                  expanded={showAllPersonal}
                  onToggle={() => setShowAllPersonal((prev) => !prev)}
                />
              </m.div>
            </DecodeIn>
          </TabsContent>

          {/* GAMES TAB */}
          <TabsContent value="games" className="mt-0 focus-visible:ring-0">
            <DecodeIn>
              <m.div
                key="tab-games"
                initial={hasSwitchedTab ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={tabTransition}
                className="border-line border-t pt-8 motion-reduce:transform-none!"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="bg-primary h-1.5 w-1.5 shrink-0"
                    />
                    <span className="hud-label text-foreground/85 text-[11px]">
                      GAMES
                    </span>
                  </div>
                  <span className="hud-label text-muted-foreground text-[10px]">
                    {pad2(games.length)} RELEASES
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {games.map((game, index) => (
                    <ProjectCard
                      key={game.title}
                      item={game}
                      indexLabel={`${pad2(index + 1)} / ${pad2(games.length)}`}
                      showTech={false}
                    />
                  ))}
                </div>
              </m.div>
            </DecodeIn>
          </TabsContent>
        </Tabs>
      </div>
      <CursorPreview item={preview} />
    </section>
  );
}
