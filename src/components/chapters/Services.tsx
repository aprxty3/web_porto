import { useState } from "react";
import { services } from "@/data/content";
import { ShowAllToggle, collapseClass, type CollapseLimits } from "@/components/Collapse";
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
                className="h-1.5 w-1.5 shrink-0 bg-primary"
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
              className="mt-3 font-display text-[clamp(2.8rem,12.5vw,4.25rem)] leading-[0.88] font-semibold tracking-[-0.04em] text-foreground uppercase md:text-[clamp(4.25rem,7.2vw,6.75rem)]"
            />
          </div>

          <div className="max-w-md space-y-2.5">
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Here are some of the services I offer. If you have any questions,
              feel free to reach out.
            </p>
            <p className="hud-label text-[10px] text-muted-foreground md:text-[11px]">
              CAPABILITIES // {pad2(services.length)} SERVICES
            </p>
          </div>
        </div>

        {/* Service rows */}
        <ul className="border-t border-line">
          {services.map((item, index) => (
            <li key={item.service} className={collapseClass(index, showAll, SERVICE_LIMITS)}>
              <a
                href="#contact"
                onClick={handleRowClick}
                className="group relative block overflow-hidden border-b border-line px-3 py-5 transition-colors duration-200 hover:border-b-primary/45 hover:bg-surface/80 focus-visible:border-b-primary/45 focus-visible:bg-surface/80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:px-4 md:py-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[2px] -translate-x-full bg-primary transition-transform duration-200 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
                />

                <div className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3.5 gap-y-2.5 md:grid-cols-12 md:items-center md:gap-4">
                  <span className="col-start-1 row-start-1 hud-label text-[11px] text-muted-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary md:col-span-1 md:col-start-auto md:row-start-auto">
                    {pad2(index + 1)}
                  </span>

                  <h3 className="col-start-2 row-start-1 font-display text-lg leading-snug font-medium text-foreground md:col-span-3 md:col-start-auto md:row-start-auto md:text-[21px]">
                    <ScrambleText text={item.service} />
                  </h3>

                  <p className="col-span-3 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/85 group-focus-visible:text-foreground/85 md:col-span-4 md:text-[15px]">
                    {item.description}
                  </p>

                  <div className="col-span-3 flex flex-wrap gap-1.5 pt-0.5 md:col-span-3 md:justify-end md:pt-0">
                    {item.tags?.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="rounded-[2px] border-line bg-background/60 px-2 py-0.5 font-mono text-[9.5px] font-normal tracking-[0.06em] text-muted-foreground uppercase transition-colors group-hover:border-foreground/20 group-hover:text-foreground/90 group-focus-visible:border-foreground/20 group-focus-visible:text-foreground/90"
                      >
                        <ScrambleText text={tag} />
                      </Badge>
                    ))}
                  </div>

                  <span
                    aria-hidden="true"
                    className="col-start-3 row-start-1 text-right font-mono text-sm text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary group-focus-visible:translate-x-1 group-focus-visible:text-primary motion-reduce:transform-none md:col-span-1 md:col-start-auto md:row-start-auto"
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
