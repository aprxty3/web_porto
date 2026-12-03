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
                className="bg-primary h-1.5 w-1.5 shrink-0"
              />
              <DecodeText
                text="07 // CONTACT"
                className="hud-label text-muted-foreground"
              />
            </div>

            <span className="hud-label text-muted-foreground hidden md:inline-flex">
              STATUS // AVAILABLE FOR WORK
            </span>

            <span className="hud-label text-foreground inline-flex items-center gap-2 md:hidden">
              <span
                aria-hidden="true"
                className="bg-primary h-1.5 w-1.5 rounded-full"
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
            className="font-display text-foreground mt-5 text-[clamp(3rem,13vw,4.5rem)] leading-[0.88] font-semibold tracking-[-0.04em] uppercase md:mt-6 md:text-[clamp(4.75rem,8.4vw,8rem)]"
          />

          {/* Main 2-column content */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-foreground/85 max-w-lg text-base leading-relaxed sm:text-lg">
                  I&apos;m currently available for freelance work and open to
                  discussing new projects across mobile, backend and AI
                  engineering.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <Magnetic strength={0.25} className="w-full sm:w-auto">
                    <Button
                      asChild
                      className="group bg-primary hud-label text-primary-foreground hover:bg-primary/90 h-12 w-full rounded-[2px] px-6 font-medium sm:w-auto"
                    >
                      <a href="mailto:d.ajiprasetyo43@gmail.com">
                        <RollLabel text="D.AJIPRASETYO43@GMAIL.COM →" />
                      </a>
                    </Button>
                  </Magnetic>

                  <Button
                    asChild
                    variant="outline"
                    className="group border-foreground/20 hud-label text-foreground hover:border-primary/60 hover:bg-surface/60 hover:text-foreground h-12 w-full rounded-[2px] bg-transparent px-6 font-normal sm:w-auto"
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

              <p className="hud-label text-muted-foreground mt-7 text-[10.5px]">
                BASE // INDONESIA (UTC+07:00)
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="hud-label text-muted-foreground mb-3 text-[10.5px]">
                DIRECT CHANNELS // SOCIALS
              </p>

              <ul className="border-line border-t">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-line hover:border-b-primary/45 hover:bg-surface/70 focus-visible:border-b-primary/45 focus-visible:bg-surface/70 focus-visible:ring-ring flex min-h-12 items-center justify-between gap-4 border-b px-2 py-3.5 transition-colors focus-visible:ring-2 focus-visible:outline-hidden focus-visible:ring-inset"
                    >
                      <span className="hud-label inline-flex items-center gap-4 text-[11px]">
                        <span className="text-primary">{social.code}</span>
                        <span className="text-foreground">{social.label}</span>
                      </span>

                      <span className="text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground inline-flex items-center gap-2.5 font-mono text-xs transition-colors">
                        <span className="hidden sm:inline">
                          {social.handle}
                        </span>
                        <span className="sm:hidden">{social.shortHandle}</span>
                        <span
                          aria-hidden="true"
                          className="group-hover:text-primary group-focus-visible:text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transform-none"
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
        <footer className="border-line mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-5 md:mt-20">
          <p className="hud-label text-muted-foreground text-[10.5px]">
            © {CURRENT_YEAR} AJI PRASETYO
          </p>

          <button
            type="button"
            onClick={() => scrollToId("identity")}
            className="group hud-label text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex min-h-11 items-center text-[10.5px] transition-colors focus-visible:ring-2 focus-visible:outline-hidden"
          >
            <RollLabel text="RETURN TO TOP ↑" />
          </button>
        </footer>
      </div>
    </section>
  );
}
