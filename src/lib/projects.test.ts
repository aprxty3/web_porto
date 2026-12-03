import { describe, expect, test } from "bun:test";
import { workProjects } from "@/data/content";
import {
  FEATURED_WORK,
  linkCaption,
  linkText,
  primaryLink,
  splitWork,
} from "./projects";

describe("projects helpers", () => {
  test("splitWork extracts featured work in FEATURED_WORK order and puts the rest in rest", () => {
    const { featured, rest } = splitWork(workProjects);

    expect(featured.map((project) => project.title)).toEqual([
      ...FEATURED_WORK,
    ]);
    expect(featured.map((project) => project.title)).toEqual([
      "Dexter",
      "Torcons",
    ]);
    expect(rest).toHaveLength(workProjects.length - 2);
    expect(rest.some((project) => project.title === "Dexter")).toBe(false);
    expect(rest.some((project) => project.title === "Torcons")).toBe(false);
  });

  test("splitWork handles empty input and skips missing featured titles", () => {
    expect(splitWork([])).toEqual({ featured: [], rest: [] });

    const onlyTorconsAndOther = workProjects.filter(
      (project) => project.title === "Torcons" || project.title === "Valgonic",
    );
    const { featured, rest } = splitWork(onlyTorconsAndOther);
    expect(featured.map((project) => project.title)).toEqual(["Torcons"]);
    expect(rest.map((project) => project.title)).toEqual(["Valgonic"]);
  });

  test("primaryLink returns null when empty and first link otherwise", () => {
    expect(primaryLink({ links: [] })).toBeNull();
    const first = { label: "Dashboard", href: "https://dexter.torcons.ai/" };
    const second = { label: "Docs", href: "https://docs.torcons.ai/" };
    expect(primaryLink({ links: [first, second] })).toEqual(first);
  });

  test("linkCaption returns NO PUBLIC LINK when empty and uppercase host without www otherwise", () => {
    expect(linkCaption({ links: [] })).toBe("NO PUBLIC LINK");
    expect(
      linkCaption({
        links: [{ label: "x", href: "https://www.karomap.com/" }],
      }),
    ).toBe("KAROMAP.COM");
    expect(
      linkCaption({
        links: [{ label: "Dashboard", href: "https://dexter.torcons.ai/" }],
      }),
    ).toBe("DEXTER.TORCONS.AI");
  });

  test("linkText names store and code hosts by label, others by hostname", () => {
    expect(
      linkText({
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=x",
      }),
    ).toBe("PLAY STORE");
    expect(
      linkText({ label: "Frontend", href: "https://github.com/aprxty3/x" }),
    ).toBe("FRONTEND");
    expect(linkText({ label: "Chat", href: "https://chat.torcons.ai/" })).toBe(
      "CHAT.TORCONS.AI",
    );
  });
});
