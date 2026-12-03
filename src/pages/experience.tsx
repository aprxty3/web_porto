import NextLink from "next/link";
import Container from "@/components/Container";
import { ExperienceLog } from "@/components/chapters/Experience";
import { DecodeIn } from "@/components/motion/DecodeIn";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { Button } from "@/components/ui/button";
import { careerStartYear, experiences } from "@/data/content";

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function ExperiencePage() {
  return (
    <Container
      variant="page"
      path="/experience"
      title="Experience · Aprxty"
      description="Full work history of Aji Prasetyo: roles, companies, stack and what was built."
    >
      <section
        aria-labelledby="experience-page-heading"
        className="mx-auto w-full px-6 pt-28 pb-24 sm:px-10 md:px-14 md:pt-36 lg:px-16"
      >
        <Button
          asChild
          variant="outline"
          className="group border-line hud-label text-foreground hover:border-primary/60 hover:bg-surface h-11 rounded-[2px] bg-transparent px-5 font-normal"
        >
          <NextLink href="/#experience">
            <RollLabel text="← BACK TO HOME" />
          </NextLink>
        </Button>

        <div className="mt-10 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="bg-primary h-1.5 w-1.5 shrink-0"
          />
          <DecodeText
            text={`LOG // ${pad2(experiences.length)} ENTRIES SINCE ${careerStartYear}`}
            className="hud-label text-foreground/85"
          />
        </div>

        <RevealText
          as="h1"
          id="experience-page-heading"
          text="EXPERIENCE."
          accentPeriod
          className="font-display text-foreground mt-3 text-[clamp(2.8rem,12.5vw,4.25rem)] leading-[0.88] font-semibold tracking-[-0.04em] uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
        />

        <p className="text-muted-foreground mt-6 mb-10 max-w-xl text-sm leading-relaxed md:text-base">
          Every role since {careerStartYear}: startups, mid-sized engineering
          teams and freelance work. Open a row for what I built there.
        </p>

        <h2 className="sr-only">All roles</h2>
        <DecodeIn>
          <ExperienceLog entries={experiences} />
        </DecodeIn>
      </section>
    </Container>
  );
}
