import { useEffect, useState } from "react";
import NextLink from "next/link";
import Container from "@/components/Container";
import { ProjectCard } from "@/components/chapters/Work";
import { DecodeIn } from "@/components/motion/DecodeIn";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSound } from "@/components/providers/SoundProvider";
import { games, personalProjects, workProjects } from "@/data/content";

const TABS = [
  {
    id: "work",
    label: "WORK",
    short: "WORK",
    items: workProjects,
    showTech: true,
  },
  {
    id: "personal",
    label: "PERSONAL & OPEN SOURCE",
    short: "OSS",
    items: personalProjects,
    showTech: true,
  },
  {
    id: "games",
    label: "GAMES",
    short: "GAMES",
    items: games,
    showTech: false,
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

const pad2 = (n: number) => String(n).padStart(2, "0");
const isTabId = (value: string): value is TabId =>
  TABS.some((tab) => tab.id === value);

function ArchiveTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("work");
  const { tick } = useSound();

  // The home page links here as /projects#personal etc.; keep the hash in sync for sharing.
  useEffect(() => {
    // Deferred one frame: the server renders the default tab, so hydration must match first.
    const frame = requestAnimationFrame(() => {
      const fromHash = window.location.hash.slice(1);
      if (isTabId(fromHash)) setActiveTab(fromHash);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function handleTabChange(next: string) {
    if (!isTabId(next)) return;
    tick();
    setActiveTab(next);
    window.history.replaceState(null, "", `#${next}`);
  }

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange}>
      <TabsList className="border-line bg-surface/70 grid h-auto w-full grid-cols-3 rounded-[2px] border p-1 lg:inline-flex lg:w-auto">
        {TABS.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            className="hud-label text-muted-foreground hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-h-11 gap-2 rounded-[2px] px-3 py-2 text-[10.5px] font-medium transition-colors data-[state=active]:shadow-none sm:px-4"
          >
            <span className="md:hidden">{tab.short}</span>
            <span className="max-md:hidden">{tab.label}</span>
            <span className="tabular-nums opacity-60">
              {pad2(tab.items.length)}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {TABS.map((tab) => (
        <TabsContent
          key={tab.id}
          value={tab.id}
          className="mt-8 focus-visible:ring-0"
        >
          <h2 className="sr-only">{tab.label} projects</h2>
          <DecodeIn className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tab.items.map((item, index) => (
              <ProjectCard
                key={item.title}
                item={item}
                indexLabel={`${pad2(index + 1)} / ${pad2(tab.items.length)}`}
                showTech={tab.showTech}
              />
            ))}
          </DecodeIn>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default function ProjectsPage() {
  const total = workProjects.length + personalProjects.length + games.length;

  return (
    <Container
      variant="page"
      path="/projects"
      title="All projects · Aprxty"
      description="Every work, personal, open source and game project by Aji Prasetyo."
    >
      <section
        aria-labelledby="projects-heading"
        className="mx-auto w-full px-6 pt-28 pb-24 sm:px-10 md:px-14 md:pt-36 lg:px-16"
      >
        <Button
          asChild
          variant="outline"
          className="group border-line hud-label text-foreground hover:border-primary/60 hover:bg-surface h-11 rounded-[2px] bg-transparent px-5 font-normal"
        >
          <NextLink href="/#work">
            <RollLabel text="← BACK TO HOME" />
          </NextLink>
        </Button>

        <div className="mt-10 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="bg-primary h-1.5 w-1.5 shrink-0"
          />
          <DecodeText
            text={`ARCHIVE // ${pad2(total)} PROJECTS`}
            className="hud-label text-foreground/85"
          />
        </div>

        <RevealText
          as="h1"
          id="projects-heading"
          text="ALL PROJECTS."
          accentPeriod
          className="font-display text-foreground mt-3 text-[clamp(2.8rem,12.5vw,4.25rem)] leading-[0.88] font-semibold tracking-[-0.04em] uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
        />

        <p className="text-muted-foreground mt-6 mb-10 max-w-xl text-sm leading-relaxed md:text-base">
          Production work, personal and open source projects, and games. Each
          card links to the live product or its source where one is public.
        </p>

        <ArchiveTabs />
      </section>
    </Container>
  );
}
