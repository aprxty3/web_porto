import type { Experience } from "@/data/content";

/** One company in the experience log, with every role held there (newest first). */
export type ExperienceGroup = {
  companyName: string;
  period: string;
  roles: Experience[];
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Month index for "Mon YYYY"; "Present" sorts after every real date. */
function monthIndex(label: string): number {
  if (label === "Present") return Number.POSITIVE_INFINITY;
  const [month = "", year = ""] = label.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month);
}

function bounds(duration: string): [string, string] {
  const [start = "", end = start] = duration
    .split(" - ")
    .map((part) => part.trim());
  return [start, end];
}

function spanOf(roles: Experience[]): string {
  const ranges = roles.map((r) => bounds(r.duration));
  const start = ranges.reduce((a, b) =>
    monthIndex(b[0]) < monthIndex(a[0]) ? b : a,
  )[0];
  const end = ranges.reduce((a, b) =>
    monthIndex(b[1]) > monthIndex(a[1]) ? b : a,
  )[1];
  return start === end ? start : `${start} - ${end}`;
}

/** Merges consecutive roles at the same company into one log entry, keeping list order. */
export function groupExperiences(
  entries: readonly Experience[],
): ExperienceGroup[] {
  const groups: { companyName: string; roles: Experience[] }[] = [];
  for (const entry of entries) {
    const last = groups.at(-1);
    if (last?.companyName === entry.companyName) last.roles.push(entry);
    else groups.push({ companyName: entry.companyName, roles: [entry] });
  }
  return groups.map((g) => ({ ...g, period: spanOf(g.roles) }));
}
