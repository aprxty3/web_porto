import type { ReactNode } from "react";
import Head from "next/head";
import { LazyMotion } from "motion/react";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";
import { HudFrame } from "@/components/chrome/HudFrame";
import { Nav } from "@/components/chrome/Nav";
import { StatusBar } from "@/components/chrome/StatusBar";
import { Cursor } from "@/components/chrome/Cursor";
import { useActiveChapter } from "@/components/chrome/useActiveChapter";
import { CHAPTERS } from "@/lib/chapters";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
  navRight?: ReactNode;
};

const loadMotionFeatures = () =>
  import("@/lib/motion-features").then((mod) => mod.default);

const SITE_URL = "https://aprxty.site";

function ChromeShell({
  children,
  className,
  navRight,
}: {
  children: ReactNode;
  className?: string;
  navRight?: ReactNode;
}) {
  const activeChapter = useActiveChapter();
  const isInverted = CHAPTERS[activeChapter]?.id === "discipline";

  return (
    <>
      <a
        href="#identity"
        className="sr-only fixed top-6 left-6 z-[70] rounded-[2px] border border-primary bg-background px-4 py-2 hud-label text-foreground focus:not-sr-only focus:outline-hidden focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <HudFrame inverted={isInverted} />
      <Nav
        activeChapter={activeChapter}
        inverted={isInverted}
        right={navRight}
      />

      <main className={cn("relative z-10 w-full", className)}>
        {children}
      </main>

      <StatusBar activeChapter={activeChapter} inverted={isInverted} />
      <Cursor inverted={isInverted} />
    </>
  );
}

export default function Container(props: ContainerProps) {
  const { children, className, navRight, ...customMeta } = props;
  const meta = {
    title: "Aprxty",
    description: "Software Engineer (Mobile & Backend Developer)",
    image: `${SITE_URL}/assets/logo.webp`,
    type: "website",
    ...customMeta,
  };

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <SmoothScrollProvider>
        <Head>
          <title>{meta.title}</title>
          <meta name="robots" content="follow, index" />
          <meta name="theme-color" content="#0E0C14" />
          <meta content={meta.description} name="description" />
          <link rel="canonical" href={`${SITE_URL}/`} />
          <meta property="og:url" content={`${SITE_URL}/`} />
          <meta property="og:type" content={meta.type} />
          <meta property="og:site_name" content="Aprxty" />
          <meta property="og:description" content={meta.description} />
          <meta property="og:title" content={meta.title} />
          <meta property="og:image" content={meta.image} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="Aprxty" />
          <meta name="twitter:title" content={meta.title} />
          <meta name="twitter:description" content={meta.description} />
          <meta name="twitter:image" content={meta.image} />
          <link rel="manifest" href="/manifest.json" />
          <link
            rel="preload"
            href="/fonts/ClashGrotesk-Variable.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <link rel="apple-touch-icon" href="/icon-192x192.png" />
        </Head>

        <ChromeShell className={className} navRight={navRight}>
          {children}
        </ChromeShell>
      </SmoothScrollProvider>
    </LazyMotion>
  );
}
