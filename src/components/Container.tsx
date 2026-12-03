import Head from "next/head";
import Link from "next/link";
import {AnimatePresence, LazyMotion} from "motion/react";
import * as m from "motion/react-m";
import {cn} from "@/lib/utils";
import {
    SmoothScrollProvider,
    useSmoothScroll,
} from "@/components/providers/SmoothScroll";
import {useState, useEffect} from "react";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import styles from "@/styles/Container.module.css";

type IconProps = {
    ["data-hide"]: boolean;
};

type ContainerProps = {
    children: React.ReactNode;
    title?: string;
    description?: string;
    className?: string;
};

type NavProps = {
    text: string;
    href: string;
    i: number;
    className?: string;
};

const variants = {
    visible: (i: number) => ({
        opacity: 1,
        transition: {
            delay: i * 0.12,
        },
    }),
    hidden: {opacity: 0},
};

const loadMotionFeatures = () =>
    import("@/lib/motion-features").then((mod) => mod.default);

const SITE_URL = "https://aprxty.site";

const navLinks = [
    {href: "#home", text: "Home"},
    {href: "#about", text: "About"},
    {href: "#experiences", text: "Experiences"},
    {href: "#projects", text: "Projects"},
    {href: "#games", text: "Games"},
    {href: "#services", text: "Services"},
];

function NavItem(props: NavProps) {
    const {scrollToId} = useSmoothScroll();

    function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
        const href = e.currentTarget.getAttribute("href");

        if (href?.startsWith("#")) {
            e.preventDefault();
            scrollToId(href);
        }
    }

    return (
        <m.li
            className={props.className}
            variants={variants}
            custom={props.i}
            initial="hidden"
            animate="visible"
            exit="hidden"
        >
            <a
                href={props.href}
                onClick={handleClick}
                className={cn(props.i === 0 && "nav-active", "nav-link")}
            >
                {props.text}
            </a>
        </m.li>
    );
}

export default function Container(props: ContainerProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const {children, ...customMeta} = props;
    const meta = {
        title: "Aprxty",
        description: "Software Engineer (Mobile & Backend Developer)",
        image: `${SITE_URL}/assets/logo.webp`,
        type: "website",
        ...customMeta,
    };

    // handle scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
            window.scrollTo(0, 0);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <LazyMotion features={loadMotionFeatures} strict>
            <SmoothScrollProvider>
            <Head>
                <title>{meta.title}</title>
                <meta name="robots" content="follow, index"/>
                <meta name="theme-color" content="#7B82FE"/>
                <meta content={meta.description} name="description"/>
                <link rel="canonical" href={`${SITE_URL}/`}/>
                <meta property="og:url" content={`${SITE_URL}/`}/>
                <meta property="og:type" content={meta.type}/>
                <meta property="og:site_name" content="Aprxty"/>
                <meta property="og:description" content={meta.description}/>
                <meta property="og:title" content={meta.title}/>
                <meta property="og:image" content={meta.image}/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:site" content="Aprxty"/>
                <meta name="twitter:title" content={meta.title}/>
                <meta name="twitter:description" content={meta.description}/>
                <meta name="twitter:image" content={meta.image}/>
                <link rel="manifest" href="/manifest.json"/>
                <link
                    rel="preload"
                    href="/fonts/ClashGrotesk-Variable.woff2"
                    as="font"
                    type="font/woff2"
                    crossOrigin="anonymous"
                />
                <link rel="apple-touch-icon" href="/icon-192x192.png"/>
            </Head>
            <nav
                className={cn(
                    styles.nav,
                    isScrolled
                        ? "bg-linear-to-br from-background to-transparent shadow-md backdrop-blur-sm transition"
                        : "bg-transparent",
                )}
            >
                <div className="absolute inset-y-0 right-0 flex items-center sm:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={cn(
                            styles.burger,
                            "inline-flex transform items-center justify-center rounded-md p-2 transition-all duration-300 focus:outline-hidden",
                        )}
                        aria-controls="mobile-menu"
                        aria-expanded="false"
                    >
                        <span className="sr-only">Open main menu</span>
                        <MenuIcon data-hide={isOpen}/>
                        <CrossIcon data-hide={!isOpen}/>
                    </button>
                </div>
                <Link href="/">
                    <span className="text-lg font-semibold">aprxty</span>
                </Link>

                {/* Desktop menu */}
                <ul className={styles["desktop-nav"]}>
                    {navLinks.map((link, i) => (
                        <NavItem
                            key={link.href}
                            href={link.href}
                            text={link.text}
                            i={i}
                            className="text-base"
                        />
                    ))}
                </ul>

                {/* Mobile menu */}
                <AnimatePresence key="menu">
                    {isOpen && (
                        <m.div
                            className="fixed right-0 top-0 z-40 flex h-screen w-full flex-col justify-start overflow-y-hidden bg-background"
                            initial={{x: "100%"}}
                            animate={{x: 0}}
                            exit={{x: "100%"}}
                            transition={{duration: 1, type: "spring", bounce: 0.25}}
                        >
                            {/* Expandable menu */}
                            <div
                                className="flex h-20 max-h-20 min-h-[60px] w-full items-center justify-between border-b pl-[22px] pr-1">
                                <span className="text-base font-medium lowercase">Menu</span>
                                <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    className={styles.burger}
                                    aria-controls="mobile-menu"
                                    aria-expanded="false"
                                >
                                    <span className="sr-only">Open main menu</span>
                                    <CrossIcon data-hide={!isOpen}/>
                                </button>
                            </div>
                            <div className="flex h-full flex-col items-start justify-between overflow-y-auto">
                                {/* Links */}
                                <ul className="flex min-h-fit w-full flex-col items-start space-y-6 px-[22px] py-[58px]">
                                    {navLinks.map((link, i) => (
                                        <button key={link.href} onClick={() => setIsOpen(false)}>
                                            <NavItem
                                                href={link.href}
                                                text={link.text}
                                                i={i}
                                                className="text-xl"
                                            />
                                        </button>
                                    ))}
                                </ul>

                                {/* Footer */}
                                <div className="flex min-h-fit w-full flex-col space-y-8 px-[22px] py-10">
                  <span className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} aprxty. All rights reserved.
                  </span>
                                </div>
                            </div>
                        </m.div>
                    )}
                </AnimatePresence>
                <style jsx global>{`
                    html,
                    body {
                        overflow-y: ${isOpen ? "hidden" : "initial"};
                        scrollbar-width: ${isOpen ? "none" : "unset"};
                        -ms-overflow-style: ${isOpen ? "none" : "unset"};
                        touch-action: ${isOpen ? "none" : "unset"};
                        -ms-touch-action: ${isOpen ? "none" : "unset"};
                    }
                `}</style>
            </nav>

            <AnimatePresence mode="wait">
                {isLoading && <Preloader/>}
            </AnimatePresence>

            {/* Main content */}
            <main className={cn("container", props.className)}>{children}</main>
            <Footer/>
            </SmoothScrollProvider>
        </LazyMotion>
    );
}

function MenuIcon(props: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute h-5 w-5 text-neutral-100"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            {...props}
        >
            <path
                d="M2.5 2.5H17.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M2.5 7.5H17.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M2.5 12.5H17.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function CrossIcon(props: IconProps) {
    return (
        <svg
            className="absolute h-5 w-5 text-neutral-100"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            shapeRendering="geometricPrecision"
            {...props}
        >
            <path d="M18 6L6 18"/>
            <path d="M6 6l12 12"/>
        </svg>
    );
}