import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { aboutStats, careerStartYear, disciplines } from "@/data/content";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";

const METRIC_SUBLABELS = [
  `SINCE ${careerStartYear}`,
  "WORK · OSS · GAMES",
  "FULL-TIME · FREELANCE",
] as const;

export function Discipline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [
      "inset(0% 0% 100% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(100% 0% 0% 0%)",
    ],
  );

  return (
    <section
      ref={sectionRef}
      id="discipline"
      aria-labelledby="discipline-heading"
      className="relative overflow-x-clip py-20 text-inverted-foreground md:flex md:min-h-svh md:flex-col md:justify-center md:py-20"
    >
      {/* Dark fallback base + scroll-wiped light inverted surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-background"
      />
      <m.div
        aria-hidden="true"
        style={{ clipPath }}
        className="pointer-events-none absolute inset-0 -z-10 bg-inverted-background motion-reduce:[clip-path:none]!"
      />

      <div className="mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-16">
        <div className="grid grid-cols-1 gap-0 md:grid-cols-12 md:items-start md:gap-x-8 md:gap-y-6">
          {/* Eyebrow + Tagline */}
          <div className="order-1 pb-5 md:col-span-5 md:pb-0">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-primary"
              />
              <DecodeText
                text="02 // DISCIPLINE"
                className="hud-label text-inverted-foreground/75"
              />
            </div>

            <RevealText
              as="p"
              text={"Mobile to metal.\nShipping since 2020."}
              className="mt-3 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-inverted-foreground sm:text-4xl"
            />
          </div>

          {/* Discipline list (below ENGINEER. on mobile, top-right on desktop) */}
          <div className="order-3 md:order-2 md:col-span-7">
            <ul className="divide-y divide-inverted-foreground/12 border-b border-inverted-foreground/12">
              {disciplines.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <span className="inline-flex items-center gap-2.5 hud-label font-medium text-inverted-foreground">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-primary"
                    />
                    {item.name}
                  </span>
                  <span className="text-right hud-label text-inverted-foreground/65">
                    {item.tools.join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Massive display heading */}
          <div className="order-2 border-y border-inverted-foreground/12 py-4 md:order-3 md:col-span-12 md:py-5">
            <RevealText
              as="h2"
              id="discipline-heading"
              text="ENGINEER."
              accentPeriod
              className="font-display text-[clamp(3.25rem,15.5vw,4.75rem)] leading-[0.86] font-semibold tracking-[-0.04em] text-inverted-foreground uppercase md:text-[clamp(6rem,13.5vw,12.5rem)]"
            />
          </div>
        </div>

        {/* Profile overview + about paragraph */}
        <div className="grid grid-cols-1 gap-6 border-b border-inverted-foreground/12 py-6 md:grid-cols-12 md:py-8">
          <div className="hidden md:col-span-4 md:flex md:flex-col md:gap-3">
            <span className="hud-label font-medium text-inverted-foreground">
              PROFILE // OVERVIEW
            </span>
            <p className="hud-label leading-relaxed text-inverted-foreground/60">
              STARTUPS · MID-SIZED · FREELANCE
              <br />
              ACTIVE SINCE {careerStartYear} · UTC+07:00
            </p>
          </div>

          <div className="md:col-span-8">
            <p className="text-base leading-relaxed text-inverted-foreground/90 sm:text-lg md:text-[19px] md:leading-relaxed">
              I&apos;m a software and AI engineer working on backend and
              mobile. On mobile I use Flutter and Kotlin with Jetpack Compose;
              on the backend I write Go, Python and Rust. On the AI side I
              fine-tune, quantize and benchmark large language models. I have
              been working professionally since 2020, at startups, mid-sized
              companies and as a freelancer.
            </p>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="grid grid-cols-3 divide-x divide-inverted-foreground/12 pt-6 md:pt-7">
          {aboutStats.map((stat, index) => {
            const hasPlus = stat.value.endsWith("+");
            const numPart = hasPlus ? stat.value.slice(0, -1) : stat.value;
            const subLabel = METRIC_SUBLABELS[index] ?? "";

            return (
              <div
                key={stat.label}
                className="px-3 first:pl-0 last:pr-0 md:px-6"
              >
                <div className="mb-3.5 hidden items-center justify-between md:flex">
                  <span className="hud-label text-inverted-foreground/60">
                    METRIC // 0{index + 1}
                  </span>
                  <span className="hud-label text-inverted-foreground/45">
                    {subLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-4">
                  <span className="font-display text-4xl leading-none font-semibold tracking-[-0.04em] text-inverted-foreground sm:text-5xl md:text-6xl">
                    {numPart}
                    {hasPlus && <span className="text-primary">+</span>}
                  </span>
                  <span className="hud-label text-[10px] leading-snug text-inverted-foreground/70 md:text-[11px]">
                    {stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
