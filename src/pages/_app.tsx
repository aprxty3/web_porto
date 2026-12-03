import type { AppProps } from "next/app";
import { Geist, JetBrains_Mono } from "next/font/google";

import "@/styles/globals.css";

const geist = Geist({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div
      lang="en"
      className={`${geist.variable} ${jetbrainsMono.variable} font-sans`}
    >
      <style jsx global>{`
        :root {
          --font-body: ${geist.style.fontFamily};
          --font-jetbrains-mono: ${jetbrainsMono.style.fontFamily};
          --font-mono: ${jetbrainsMono.style.fontFamily};
          --font-display: var(--font-clash-grotesk);
        }
      `}</style>
      <Component {...pageProps} />
    </div>
  );
}
