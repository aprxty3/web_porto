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

// Store and code hosts read better by name ("PLAY STORE", "FRONTEND") than by hostname.
const NAMED_HOSTS = new Set([
  "PLAY.GOOGLE.COM",
  "APPS.APPLE.COM",
  "GITHUB.COM",
]);

/** Visible text for a project link: its hostname, or its label for store and code hosts. */
export function linkText(link: Link): string {
  const host = formatLinkHost(link.href);
  return NAMED_HOSTS.has(host) ? link.label.toUpperCase() : host;
}

export function linkCaption(item: { links: Link[] }): string {
  const first = primaryLink(item);
  return first ? linkText(first) : "NO PUBLIC LINK";
}
