import { Head, Html, Main, NextScript } from "next/document";
import { BOOT_KEY } from "@/lib/boot";

const BOOT_SKIP_SCRIPT = `try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="back_forward"&&sessionStorage.getItem(${JSON.stringify(BOOT_KEY)}))document.documentElement.dataset.boot="skip"}catch(e){}`;
const BOOT_SKIP_STYLE = `html[data-boot="skip"] #boot{display:none}`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Hide the server-rendered boot before first paint when returning via browser back. */}
        <style dangerouslySetInnerHTML={{ __html: BOOT_SKIP_STYLE }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SKIP_SCRIPT }} />
        <noscript>
          <style>{`#boot{display:none}`}</style>
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
