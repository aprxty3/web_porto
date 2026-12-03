import type { ComponentProps } from "react";
import { AsciiReveal } from "ascii-reveal";

/**
 * Terminal-style ASCII decode for a block of content. Content is server-rendered, so the reveal
 * runs on hydration too, and blocks below the fold decode as they scroll into view.
 */
export function DecodeIn(props: ComponentProps<typeof AsciiReveal>) {
  return <AsciiReveal preset="terminal" duration="cinematic" revealOnHydrate lazy {...props} />;
}
