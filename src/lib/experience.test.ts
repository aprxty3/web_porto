import { describe, expect, test } from "bun:test";
import type { Experience } from "@/data/content";
import { groupExperiences } from "./experience";

const role = (
  companyName: string,
  duration: string,
  jobTitle = "Engineer",
): Experience => ({
  companyName,
  jobType: "Full-time",
  jobTitle,
  duration,
  description: "",
});

describe("groupExperiences", () => {
  test("merges consecutive roles at the same company, newest first", () => {
    const groups = groupExperiences([
      role("DSI", "Apr 2025 - Present", "Software & AI Engineer"),
      role("DSI", "Dec 2021 - Present", "Mobile Dev Engineer"),
      role("Axar School", "May 2021 - Nov 2021"),
      role("Axar School", "Nov 2020 - Apr 2021"),
    ]);

    expect(groups.map((g) => g.companyName)).toEqual(["DSI", "Axar School"]);
    expect(groups[0]?.roles.map((r) => r.jobTitle)).toEqual([
      "Software & AI Engineer",
      "Mobile Dev Engineer",
    ]);
  });

  test("period spans the earliest start to the latest end", () => {
    const [dsi, axar] = groupExperiences([
      role("DSI", "Apr 2025 - Present"),
      role("DSI", "Dec 2021 - Present"),
      role("Axar School", "May 2021 - Nov 2021"),
      role("Axar School", "Nov 2020 - Apr 2021"),
    ]);

    expect(dsi?.period).toBe("Dec 2021 - Present");
    expect(axar?.period).toBe("Nov 2020 - Nov 2021");
  });

  test("handles overlapping roles and single-month durations", () => {
    const [undip, aws] = groupExperiences([
      role("Undip", "Aug 2020 - Dec 2020"),
      role("Undip", "May 2020 - Dec 2020"),
      role("AWS", "Oct 2019"),
    ]);

    expect(undip?.period).toBe("May 2020 - Dec 2020");
    expect(aws?.period).toBe("Oct 2019");
    expect(aws?.roles).toHaveLength(1);
  });

  test("a company that reappears later stays a separate entry", () => {
    const groups = groupExperiences([
      role("A", "Jan 2024 - Present"),
      role("B", "Jan 2023 - Dec 2023"),
      role("A", "Jan 2022 - Dec 2022"),
    ]);

    expect(groups.map((g) => g.companyName)).toEqual(["A", "B", "A"]);
  });
});
