import { Button } from "@/components/ui/button";
import { DecodeText } from "@/components/motion/DecodeText";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealText } from "@/components/motion/RevealText";
import { RollLabel } from "@/components/motion/RollLabel";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

type SocialLink = {
  code: string;
  label: string;
  handle: string;
  shortHandle: string;
  href: string;
};

const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    code: "01",
    label: "GITHUB",
    handle: "github.com/aprxty3",
    shortHandle: "aprxty3",
    href: "https://github.com/aprxty3",
  },
  {
    code: "02",
    label: "LINKEDIN",
    handle: "linkedin.com/in/ajiprasetyo43",
    shortHandle: "ajiprasetyo43",
    href: "https://www.linkedin.com/in/ajiprasetyo43",
  },
  {
    code: "03",
    label: "TELEGRAM",
    handle: "t.me/Aprxty",
    shortHandle: "@Aprxty",
    href: "https://t.me/Aprxty",
  },
  {
    code: "04",
    label: "ITCH.IO",
    handle: "aprxty3.itch.io",
    shortHandle: "aprxty3.itch.io",
    href: "https://aprxty3.itch.io/",
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Contact() {
  const { scrollToId } = useSmoothScroll();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip pt-20 pb-24 md:flex md:min-h-svh md:flex-col md:justify-between md:pt-24 md:pb-20"
    >
      <div className="mx-auto flex w-full flex-1 flex-col justify-between px-6 sm:px-10 md:px-14 lg:px-16">
        <div>
          {/* Top eyebrow bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-primary"
              />
              <DecodeText
                text="07 // CONTACT"
                className="hud-label text-muted-foreground"
              />
            </div>

            <span className="hidden hud-label text-muted-foreground md:inline-flex">
              STATUS // AVAILABLE FOR WORK
            </span>

            <span className="inline-flex items-center gap-2 hud-label text-foreground md:hidden">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-primary"
              />
              AVAILABLE FOR WORK
            </span>
          </div>

          {/* Display headline */}
          <RevealText
            as="h2"
            id="contact-heading"
            text={"LET'S BUILD\nSOMETHING."}
            accentPeriod
            className="mt-5 font-display text-[clamp(3rem,13vw,4.5rem)] leading-[0.88] font-semibold tracking-[-0.04em] text-foreground uppercase md:mt-6 md:text-[clamp(4.75rem,8.4vw,8rem)]"
          />

          {/* Main 2-column content */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="max-w-lg text-base leading-relaxed text-foreground/85 sm:text-lg">
                  I&apos;m currently available for freelance work and open to
                  discussing new projects across mobile, backend, and AI
                  engineering.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <Magnetic strength={0.25} className="w-full sm:w-auto">
                    <Button
                      asChild
                      className="group h-12 w-full rounded-[2px] bg-primary px-6 hud-label font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto"
                    >
                      <a href="mailto:d.ajiprasetyo43@gmail.com">
                        <RollLabel text="D.AJIPRASETYO43@GMAIL.COM →" />
                      </a>
                    </Button>
                  </Magnetic>

                  <Button
                    asChild
                    variant="outline"
                    className="group h-12 w-full rounded-[2px] border-foreground/20 bg-transparent px-6 hud-label font-normal text-foreground hover:border-primary/60 hover:bg-surface/60 hover:text-foreground sm:w-auto"
                  >
                    <a
                      href="https://t.me/Aprxty"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <RollLabel text="TELEGRAM @APRXTY" />
                    </a>
                  </Button>
                </div>
              </div>

              <p className="mt-7 hud-label text-[10.5px] text-muted-foreground">
                BASE // INDONESIA (UTC+07:00)
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="mb-3 hud-label text-[10.5px] text-muted-foreground">
                DIRECT CHANNELS // SOCIALS
              </p>

              <ul className="border-t border-line">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-12 items-center justify-between gap-4 border-b border-line px-2 py-3.5 transition-colors hover:border-b-primary/45 hover:bg-surface/70 focus-visible:border-b-primary/45 focus-visible:bg-surface/70 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    >
                      <span className="inline-flex items-center gap-4 hud-label text-[11px]">
                        <span className="text-primary">{social.code}</span>
                        <span className="text-foreground">{social.label}</span>
                      </span>

                      <span className="inline-flex items-center gap-2.5 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground">
                        <span className="hidden sm:inline">{social.handle}</span>
                        <span className="sm:hidden">{social.shortHandle}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-primary motion-reduce:transform-none"
                        >
                          ↗
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer colophon */}
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 md:mt-20">
          <p className="hud-label text-[10.5px] text-muted-foreground">
            © {CURRENT_YEAR} AJI PRASETYO
          </p>

          <button
            type="button"
            onClick={() => scrollToId("identity")}
            className="group inline-flex min-h-11 items-center hud-label text-[10.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RollLabel text="RETURN TO TOP ↑" />
          </button>
        </footer>
      </div>
    </section>
  );
}
