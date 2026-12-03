import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import {
  careerStartYear,
  disciplines,
  experiences,
  games,
  heroStack,
  heroTagline,
  personalProjects,
  services,
  stackCategories,
  stackMarquee,
  workProjects,
  yearsActive,
} from "./content";

describe("content data", () => {
  test("heroTagline matches approved copy", () => {
    expect(heroTagline).toBe("Software (Backend & Mobile) and AI Engineer.");
  });

  test("DSI Apr 2025 experience has updated job title", () => {
    const dsi = experiences.find((e) => e.duration.startsWith("Apr 2025"));
    expect(dsi).toBeDefined();
    expect(dsi?.jobTitle).toBe("Software & AI Engineer");
  });

  test("services use AI Engineering instead of Infrastructure", () => {
    const names = services.map((s) => s.service);
    expect(names).toContain("AI Engineering");
    for (const name of names) {
      expect(name.toLowerCase()).not.toContain("infrastructure");
    }
  });

  test("heroStack includes TypeScript and stackCategories avoids Infra", () => {
    expect(heroStack).toContain("TypeScript");
    expect(disciplines.map((d) => d.name)).toContain("AI Engineering");
    for (const category of stackCategories) {
      expect(category.name.toLowerCase()).not.toContain("infra");
    }
  });

  test("no invented facts across stack lists and service tags", () => {
    const experiencesWithoutTech = experiences.map((e) => ({
      companyName: e.companyName,
      jobType: e.jobType,
      jobTitle: e.jobTitle,
      duration: e.duration,
      description: e.description,
    }));
    const corpus = JSON.stringify([
      experiencesWithoutTech,
      workProjects,
      personalProjects,
      games,
      services.map((s) => s.description),
    ]).toLowerCase();

    const terms: string[] = [
      ...heroStack,
      ...stackCategories.flatMap((c) => c.items),
      ...stackMarquee.flat(),
      ...services.flatMap((s) => s.tags ?? []),
    ];

    for (const term of terms) {
      expect(corpus).toContain(term.toLowerCase());
    }
  });

  test("each experience tech term appears in its own description", () => {
    for (const experience of experiences) {
      const description = experience.description.toLowerCase();
      for (const term of experience.tech ?? []) {
        expect(description).toContain(term.toLowerCase());
      }
    }
  });

  test("every project and game image exists in public", () => {
    const items = [...workProjects, ...personalProjects, ...games];
    for (const item of items) {
      if (item.image) {
        expect(existsSync(join("public", item.image))).toBe(true);
      }
    }
  });

  test("yearsActive computes years since careerStartYear", () => {
    expect(yearsActive(new Date("2026-12-03"))).toBe(2026 - careerStartYear);
  });
});
