import Container from "@/components/Container";
import SplineScene from "@/components/SplineScene";
import { useEffect, useState } from "react";
import styles from "@/styles/Home.module.css";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { TriangleDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import VanillaTilt from "vanilla-tilt";
import * as m from "motion/react-m";
import {
  aboutStats,
  experiences,
  games,
  personalProjects,
  services,
  workProjects,
  type Project,
} from "@/data/content";

const INITIAL_VISIBLE_PROJECTS = 6;
const INITIAL_VISIBLE_EXPERIENCES = 4;

export default function Home() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    function handleScroll() {
      let current = "";
      setIsScrolled(window.scrollY > 0);

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 250) {
          current = section.getAttribute("id") ?? "";
        }
      });

      navLinks.forEach((li) => {
        li.classList.toggle("nav-active", li.getAttribute("href") === `#${current}`);
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Container>
      <div>
        <Gradient />

        <section
          id="home"
          className="mt-40 flex w-full flex-col items-center xl:mt-0 xl:min-h-screen xl:flex-row xl:justify-between"
        >
          <div className={styles.intro}>
            <div className="flex flex-row flex-wrap items-center gap-1.5">
              {["Flutter", "Kotlin", "Go", "Python", "Rust"].map((tech) => (
                <span key={tech} className={styles.pill}>
                  {tech}
                </span>
              ))}
            </div>
            <div>
              <h1>
                <span className="text-6xl tracking-tighter text-foreground 2xl:text-8xl">
                  Hello, I&apos;m
                  <br />
                </span>
                <span className="clash-grotesk text-gradient text-6xl 2xl:text-8xl">
                  Aji Prasetyo.
                </span>
              </h1>
              <p className="mt-1 max-w-lg text-lg tracking-tight text-foreground 2xl:text-2xl">
                Software Engineer (Mobile & Backend Developer)
              </p>
              <p className="mt-1 max-w-lg tracking-tight text-muted-foreground 2xl:text-xl">
                I build mobile apps, backend services and the infrastructure
                around AI models.
              </p>
            </div>
            <span className="flex flex-row items-center space-x-1.5 pt-6">
              <Link href="mailto:d.ajiprasetyo43@gmail.com" passHref>
                <Button>
                  Get in touch <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <LearnMoreButton />
            </span>

            <div className={cn(styles.scroll, isScrolled && styles["scroll--hidden"])}>
              Scroll to discover{" "}
              <TriangleDownIcon className="mt-1 animate-bounce" />
            </div>
          </div>
          <div id={styles["canvas-container"]} className="mt-14 h-full w-full xl:mt-0">
            <SplineScene
              scene="/assets/scene.splinecode"
              poster="/assets/scene-poster.webp"
            />
          </div>
        </section>

        <section id="about">
          <div className="my-14 flex max-w-6xl flex-col justify-start space-y-10">
            <h2 className="py-16 pb-2 text-3xl leading-normal font-light tracking-tighter text-foreground xl:text-[40px]">
              I&apos;m a software engineer working on mobile and backend. On
              mobile I use Flutter and Kotlin with Jetpack Compose. On the
              backend I write Go, Python and Rust. I also build infrastructure
              for fine-tuning and running large language models. I have been
              working professionally since 2020, at startups, mid-sized
              companies and as a freelancer.
            </h2>
            <div className="grid grid-cols-2 gap-8 xl:grid-cols-3">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center xl:items-start xl:text-start"
                >
                  <span className="clash-grotesk text-gradient text-4xl font-semibold tracking-tight xl:text-6xl">
                    {stat.value}
                  </span>
                  <span className="tracking-tight text-muted-foreground xl:text-lg">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experiences">
          <SectionGlow />
          <div className="my-64">
            <SectionHeading
              label="Experiences"
              title="Work experiences."
              subtitle="I've worked on a variety of jobs, from:"
            />
            <ExperienceList />
          </div>
        </section>

        <section id="projects">
          <SectionGlow />
          <div className="my-64">
            <SectionHeading
              label="Projects"
              title="Streamlined digital experiences."
              subtitle="I've worked on a variety of projects. Here are some of them:"
            />
            <ProjectGroup title="Work" projects={workProjects} />
            <ProjectGroup title="Personal / Open Source" projects={personalProjects} />
          </div>
        </section>

        <section id="games">
          <SectionGlow />
          <div className="my-64">
            <SectionHeading
              label="Games Project"
              title="Games I created for fun."
              subtitle="Game projects I made for fun and to learn game development:"
            />
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => (
                <ProjectCard key={game.title} project={{ ...game, tech: [] }} />
              ))}
            </div>
          </div>
        </section>

        <section id="services">
          <div className="my-24 flex flex-col justify-start space-y-10">
            <m.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="grid items-center gap-1.5 md:grid-cols-2 xl:grid-cols-3"
            >
              <div className="flex flex-col py-6 xl:p-6">
                <h2 className="text-4xl font-medium tracking-tight">
                  Need more info?
                  <br />
                  <span className="text-gradient clash-grotesk tracking-normal">
                    I got you.
                  </span>
                </h2>
                <p className="mt-2 tracking-tighter text-secondary-foreground">
                  Here are some of the services I offer. If you have any
                  questions, feel free to reach out.
                </p>
              </div>
              {services.map((service) => (
                <div
                  key={service.service}
                  className="flex flex-col items-start rounded-md bg-white/5 p-14 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
                >
                  <service.icon className="my-6 text-primary" size={20} />
                  <span className="text-lg tracking-tight text-foreground">
                    {service.service}
                  </span>
                  <span className="mt-2 tracking-tighter text-muted-foreground">
                    {service.description}
                  </span>
                </div>
              ))}
            </m.div>
          </div>
        </section>

        <section id="contact" className="my-64">
          <div className="flex flex-col items-center justify-center rounded-lg bg-linear-to-br from-primary/6.5 to-white/5 px-8 py-16 text-center xl:py-24">
            <h2 className="text-4xl font-medium tracking-tighter xl:text-6xl">
              Let&apos;s work <span className="text-gradient clash-grotesk">together.</span>
            </h2>
            <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-lg">
              I&apos;m currently available for freelance work and open to
              discussing new projects.
            </p>
            <div className="flex">
              {contacts.map((contact) => (
                <Button key={contact.label} className="mt-6 ml-4" asChild>
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={contact.label}
                  >
                    <Image src={contact.icon} alt="" width={20} height={20} />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Container>
  );
}

function LearnMoreButton() {
  const { scrollToId } = useSmoothScroll();
  return (
    <Button variant="outline" onClick={() => scrollToId("about")}>
      Learn more
    </Button>
  );
}

const contacts = [
  { label: "Mail", icon: "/assets/mail.svg", href: "mailto:d.ajiprasetyo43@gmail.com" },
  { label: "Telegram", icon: "/assets/telegram.svg", href: "https://t.me/Aprxty" },
  {
    label: "LinkedIn",
    icon: "/assets/linkedin.svg",
    href: "https://www.linkedin.com/in/ajiprasetyo43/",
  },
  { label: "GitHub", icon: "/assets/github.svg", href: "https://github.com/aprxty3" },
  { label: "itch.io", icon: "/assets/itch.svg", href: "https://aprxty3.itch.io/" },
];

function SectionHeading(props: { label: string; title: string; subtitle: string }) {
  return (
    <>
      <span className="text-gradient clash-grotesk text-sm font-semibold tracking-tighter">
        {props.label}
      </span>
      <h2 className="mt-3 text-4xl font-semibold tracking-tighter xl:text-6xl">
        {props.title}
      </h2>
      <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-lg">
        {props.subtitle}
      </p>
    </>
  );
}

function ExperienceList() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? experiences : experiences.slice(0, INITIAL_VISIBLE_EXPERIENCES);

  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2">
        {visible.map((experience) => (
          <div
            key={`${experience.companyName}-${experience.jobTitle}`}
            className="flex flex-col items-start rounded-md bg-white/5 p-14 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
          >
            <h3 className="text-lg tracking-tight text-foreground">
              {experience.jobTitle}
              <span className="ml-2 text-gray-500">({experience.jobType})</span>
            </h3>
            <p className="mt-2 tracking-tighter text-muted-foreground">
              {experience.companyName}
            </p>
            <p className="mt-2 tracking-tighter text-muted-foreground">
              {experience.duration}
            </p>
            <p className="mt-2 tracking-tighter text-muted-foreground">
              {experience.description}
            </p>
          </div>
        ))}
      </div>
      {experiences.length > INITIAL_VISIBLE_EXPERIENCES && (
        <ShowAllButton
          expanded={expanded}
          total={experiences.length}
          onToggle={() => setExpanded(!expanded)}
        />
      )}
    </>
  );
}

function ShowAllButton({
  expanded,
  total,
  onToggle,
}: {
  expanded: boolean;
  total: number;
  onToggle: () => void;
}) {
  return (
    <div className="mt-6 flex justify-center">
      <Button variant="outline" aria-expanded={expanded} onClick={onToggle}>
        {expanded ? "Show less" : `Show all ${total}`}
      </Button>
    </div>
  );
}

function ProjectGroup({ title, projects }: { title: string; projects: Project[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, INITIAL_VISIBLE_PROJECTS);

  return (
    <div className="mt-14">
      <h3 className="text-2xl font-medium tracking-tight text-foreground">
        {title}
        <span className="ml-2 text-base text-muted-foreground">({projects.length})</span>
      </h3>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
      {projects.length > INITIAL_VISIBLE_PROJECTS && (
        <ShowAllButton
          expanded={expanded}
          total={projects.length}
          onToggle={() => setExpanded(!expanded)}
        />
      )}
    </div>
  );
}

function attachTilt(el: HTMLDivElement | null) {
  if (!el) return;
  VanillaTilt.init(el, {
    speed: 300,
    glare: true,
    "max-glare": 0.1,
    perspective: 900,
    scale: 0.97,
    max: 6,
  });
  return () => (el as HTMLDivElement & { vanillaTilt?: VanillaTilt }).vanillaTilt?.destroy();
}

function ProjectCard({ project }: { project: Project }) {
  const [primaryLink] = project.links;

  return (
    <Card ref={attachTilt} className="flex h-full w-full flex-col overflow-hidden">
      {project.image && (
        <CardHeader className="p-0">
          <a href={primaryLink?.href} target="_blank" rel="noreferrer" tabIndex={-1}>
            <Image
              src={project.image}
              alt={project.title}
              width={600}
              height={338}
              className="aspect-video h-auto w-full rounded-t-md bg-primary object-cover"
            />
          </a>
        </CardHeader>
      )}
      <CardContent
        className={cn(
          "flex flex-1 flex-col gap-3 p-6",
          project.image && "border-t border-white/5",
        )}
      >
        <div>
          <CardTitle className="text-lg font-medium tracking-tight">
            {project.title}
            {project.status && (
              <span className="ml-2 rounded-full border border-input px-2 py-0.5 align-middle text-xs font-normal text-muted-foreground">
                {project.status}
              </span>
            )}
          </CardTitle>
          {project.company && (
            <p className="mt-1 text-sm tracking-tight text-muted-foreground">
              {project.company}
            </p>
          )}
        </div>
        <p className="text-sm tracking-tight text-muted-foreground">{project.description}</p>
        {project.tech.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li key={tech} className={styles.pill}>
                {tech}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))
          ) : (
            <span className="text-muted-foreground">No public link</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function SectionGlow() {
  return (
    <div className="relative isolate -z-10">
      <div
        className="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-[100px] sm:-top-80 lg:-top-60"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-primary via-primary to-secondary opacity-10 sm:left-[calc(50%-30rem)] sm:w-288.75"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </div>
  );
}

function Gradient() {
  return (
    <>
      <div className="absolute -top-40 right-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <svg
          className="relative left-[calc(50%-11rem)] -z-10 h-84.75 max-w-none -translate-x-1/2 rotate-30 sm:left-[calc(50%-30rem)] sm:h-169.5"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#45de2b6b-92d5-4d68-a6a0-9b9b2abad533)"
            fillOpacity=".1"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="45de2b6b-92d5-4d68-a6a0-9b9b2abad533"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7980fe" />
              <stop offset={1} stopColor="#f0fff7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <svg
          className="relative left-[calc(50%+3rem)] h-84.75 max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-169.5"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#ecb5b0c9-546c-4772-8c71-4d3f06d544bc)"
            fillOpacity=".1"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="ecb5b0c9-546c-4772-8c71-4d3f06d544bc"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#9A70FF" />
              <stop offset={1} stopColor="#838aff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}
