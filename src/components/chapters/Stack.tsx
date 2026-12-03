import { useRef, useState } from "react";
import {
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import * as m from "motion/react-m";
import { stackCategories, stackMarquee } from "@/data/content";
import { cn } from "@/lib/utils";
import { DecodeIn } from "@/components/motion/DecodeIn";
import { ShowAllToggle, collapseClass, type CollapseLimits } from "@/components/Collapse";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DecodeText } from "@/components/motion/DecodeText";

type MarqueeTrackProps = {
  items: readonly string[];
  direction: -1 | 1;
  invertStroke?: boolean;
  initialOffsetPercent?: number;
  active: boolean;
};

function MarqueeTrack({
  items,
  direction,
  invertStroke = false,
  initialOffsetPercent = 0,
  active,
}: MarqueeTrackProps) {
  const reducedMotion = useReducedMotion();
  const baseX = useMotionValue(initialOffsetPercent);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !active) return;

    const clampedDelta = Math.min(delta, 50);
    const boost = Math.min(Math.abs(velocityFactor.get()), 6);
    const baseSpeedPercentPerSec = 2.1;
    const moveBy =
      direction * baseSpeedPercentPerSec * (1 + boost) * (clampedDelta / 1000);

    let next = baseX.get() + moveBy;
    if (next <= -50) {
      next += 50;
    } else if (next > 0) {
      next -= 50;
    }
    baseX.set(next);
  });

  const x = useTransform(baseX, (value) => `${value}%`);

  const renderGroup = (
    groupKey: string,
    groupIndex: number,
    hidden: boolean,
  ) => (
    <div
      key={groupKey}
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9 md:gap-11 md:pr-11"
    >
      {items.map((word, index) => {
        const globalIndex = groupIndex * items.length + index;
        const isOutlined = invertStroke
          ? globalIndex % 2 === 0
          : globalIndex % 2 === 1;
        const isAccentDot = globalIndex % 2 === 0;

        return (
          <div
            key={`${groupKey}-${word}`}
            className="flex shrink-0 items-center gap-6 sm:gap-9 md:gap-11"
          >
            <span
              className={cn(
                "font-display text-[clamp(2.65rem,7.2vw,6.25rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap uppercase select-none",
                isOutlined ? "text-stroke" : "text-foreground",
              )}
            >
              {word}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 shrink-0 sm:h-2 sm:w-2",
                isAccentDot ? "bg-primary" : "bg-muted-foreground/40",
              )}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="overflow-hidden py-2 sm:py-3">
      <m.div
        style={{ x }}
        className="flex w-max will-change-transform motion-reduce:transform-none!"
      >
        <div className="flex shrink-0">
          {renderGroup("primary", 0, false)}
          {renderGroup("dup-a", 1, true)}
        </div>
        <div aria-hidden="true" className="flex shrink-0">
          {renderGroup("dup-b", 2, true)}
          {renderGroup("dup-c", 3, true)}
        </div>
      </m.div>
    </div>
  );
}

// Phones show 2 categories and tablets 4 before SHOW ALL; desktop shows all nine.
const STACK_LIMITS: CollapseLimits = { base: 2, md: 4, lg: Infinity };

export function Stack() {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.05 });

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-labelledby="stack-heading"
      className="relative overflow-x-clip py-20 md:flex md:min-h-svh md:flex-col md:justify-center md:py-24"
    >
      <div className="mx-auto w-full px-6 sm:px-10 md:px-14 lg:px-16">
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="bg-primary h-1.5 w-1.5 shrink-0"
          />
          <DecodeText
            text="06 // DAILY DRIVERS"
            className="hud-label text-muted-foreground"
          />
        </div>
        <h2 id="stack-heading" className="sr-only">
          Daily Drivers and Tech Stack
        </h2>
      </div>

      {/* Opposing marquee tracks */}
      <div className="mt-10 space-y-2 py-4 sm:mt-14 sm:space-y-4 sm:py-6">
        {stackMarquee.map((items, row) => (
          <MarqueeTrack
            key={row}
            items={items}
            direction={row % 2 === 0 ? -1 : 1}
            invertStroke={row % 2 === 1}
            initialOffsetPercent={row % 2 === 1 ? -25 : 0}
            active={isInView}
          />
        ))}
      </div>

      {/* Category matrix */}
      <div className="mx-auto mt-14 w-full px-6 sm:px-10 md:mt-20 md:px-14 lg:px-16">
        <DecodeIn className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-0 lg:gap-y-10">
          {stackCategories.map((category, index) => (
            <div
              key={category.code}
              className={cn(
                "border-line border-l pl-5 lg:px-6",
                collapseClass(index, showAll, STACK_LIMITS),
              )}
            >
              <h3 className="hud-label text-[11px]">
                <span className="text-primary">{category.code}</span>{" "}
                <span className="text-foreground">{category.name}</span>
              </h3>

              <ul className="text-muted-foreground mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[11.5px] leading-relaxed tracking-[0.06em] uppercase">
                {category.items.map((item, idx) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <ScrambleText text={item} />
                    {idx < category.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/45"
                      >
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </DecodeIn>
        <ShowAllToggle
          total={stackCategories.length}
          limits={STACK_LIMITS}
          label="SHOW ALL STACK"
          expanded={showAll}
          onToggle={() => setShowAll((prev) => !prev)}
        />
      </div>
    </section>
  );
}
