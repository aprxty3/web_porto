import { useState } from "react";
import { services } from "@/data/content";
import {
  ShowAllToggle,
  collapseClass,
  type CollapseLimits,
} from "@/components/Collapse";
import { Badge } from "@/components/ui/badge";
import { DecodeText } from "@/components/motion/DecodeText";
import { RevealText } from "@/components/motion/RevealText";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

// Phones show 2 services and tablets 4 before SHOW ALL; desktop lists all seven.
const SERVICE_LIMITS: CollapseLimits = { base: 2, md: 4, lg: Infinity };

export function Services() {
  const [showAll, setShowAll] = useState(false);
  const { scrollToId } = useSmoothScroll();

  function handleRowClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToId("contact");
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip py-20 md:flex md:min-h-svh md:flex-col md:justify-center md:py-16"
    >
      <div className="mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-16">
        {/* Header */}
        <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between md:pb-7">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="bg-primary h-1.5 w-1.5 shrink-0"
              />
              <DecodeText
                text="05 // SERVICES"
                className="hud-label text-muted-foreground"
              />
            </div>

            <RevealText
              as="h2"
              id="services-heading"
              text="WHAT I DO."
              accentPeriod
              className="font-display text-foreground mt-3 text-[clamp(2.8rem,12.5vw,4.25rem)] leading-[0.88] font-semibold tracking-[-0.04em] uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
            />
          </div>

          <div className="max-w-md space-y-2.5">
            <p className="text-muted-foreground text-sm leading-relaxed md:text-base">
              What I build for clients and teams, from mobile apps and backend
              services to LLM pipelines.
            </p>
            <p className="hud-label text-muted-foreground text-[10px] md:text-[11px]">
              CAPABILITIES // {pad2(services.length)} SERVICES
            </p>
          </div>
        </div>

        {/* Service rows */}
        <ul className="border-line border-t">
          {services.map((item, index) => (
            <li
              key={item.service}
              className={collapseClass(index, showAll, SERVICE_LIMITS)}
            >
              <a
                href="#contact"
                onClick={handleRowClick}
                className="group border-line hover:border-b-primary/45 hover:bg-surface/80 focus-visible:border-b-primary/45 focus-visible:bg-surface/80 focus-visible:ring-ring relative block overflow-hidden border-b px-3 py-5 transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-hidden focus-visible:ring-inset md:px-4 md:py-4"
              >
                <span
                  aria-hidden="true"
                  className="bg-primary pointer-events-none absolute inset-y-0 left-0 w-[2px] -translate-x-full transition-transform duration-200 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
                />

                <div className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3.5 gap-y-2.5 md:grid-cols-12 md:items-center md:gap-4">
                  <span className="hud-label text-muted-foreground group-hover:text-primary group-focus-visible:text-primary col-start-1 row-start-1 text-[11px] transition-colors md:col-span-1 md:col-start-auto md:row-start-auto">
                    {pad2(index + 1)}
                  </span>

                  <h3 className="font-display text-foreground col-start-2 row-start-1 text-lg leading-snug font-medium md:col-span-3 md:col-start-auto md:row-start-auto md:text-[21px]">
                    <ScrambleText text={item.service} />
                  </h3>

                  <p className="text-muted-foreground group-hover:text-foreground/85 group-focus-visible:text-foreground/85 col-span-3 text-sm leading-relaxed transition-colors md:col-span-4 md:text-[15px]">
                    {item.description}
                  </p>

                  <div className="col-span-3 flex flex-wrap gap-1.5 pt-0.5 md:col-span-3 md:justify-end md:pt-0">
                    {item.tags?.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-line bg-background/60 text-muted-foreground group-hover:border-foreground/20 group-hover:text-foreground/90 group-focus-visible:border-foreground/20 group-focus-visible:text-foreground/90 rounded-[2px] px-2 py-0.5 font-mono text-[9.5px] font-normal tracking-[0.06em] uppercase transition-colors"
                      >
                        <ScrambleText text={tag} />
                      </Badge>
                    ))}
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-muted-foreground group-hover:text-primary group-focus-visible:text-primary col-start-3 row-start-1 text-right font-mono text-sm transition-all duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none md:col-span-1 md:col-start-auto md:row-start-auto"
                  >
                    →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <ShowAllToggle
          total={services.length}
          limits={SERVICE_LIMITS}
          label="SHOW ALL SERVICES"
          expanded={showAll}
          onToggle={() => setShowAll((prev) => !prev)}
        />
      </div>
    </section>
  );
}
