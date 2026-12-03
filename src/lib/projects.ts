import type { Link, Project } from "@/data/content";

export const FEATURED_WORK = ["Dexter", "Torcons"] as const;

export function splitWork(projects: Project[]): {
  featured: Project[];
  rest: Project[];
} {
  const byTitle = new Map<string, Project>();
  for (const project of projects) {
    if (!byTitle.has(project.title)) {
      byTitle.set(project.title, project);
    }
  }

  const featured: Project[] = [];
  const featuredSet = new Set<string>();

  for (const title of FEATURED_WORK) {
    const match = byTitle.get(title);
    if (match) {
      featured.push(match);
      featuredSet.add(title);
    }
  }

  const rest = projects.filter((project) => !featuredSet.has(project.title));

  return { featured, rest };
}

export function primaryLink(item: { links: Link[] }): Link | null {
  return item.links[0] ?? null;
}

export function formatLinkHost(href: string): string {
  try {
    const host = new URL(href).hostname.replace(/^www\./i, "");
    return host.toUpperCase();
  } catch {
    return href.replace(/^https?:\/\/(www\.)?/i, "").toUpperCase();
  }
}

export function linkCaption(item: { links: Link[] }): string {
  const first = primaryLink(item);
  if (!first) {
    return "NO PUBLIC LINK";
  }

  return formatLinkHost(first.href);
}
