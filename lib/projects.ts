import { load } from "js-yaml";

export type Project = { slug: string; title: string; description: string; category: string; tags: string[]; href: string; content: string };

const modules = import.meta.glob("/content/projects/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export function getAllProjects(): Project[] {
  return Object.entries(modules).map(([path, raw]) => {
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    const data = (frontmatter ? load(frontmatter[1]) : {}) as Record<string, unknown>;
    const content = frontmatter ? raw.slice(frontmatter[0].length) : raw;
    const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? "project";
    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      category: String(data.category ?? "Project"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      href: String(data.href ?? ""),
      content,
    };
  }).sort((a, b) => a.title.localeCompare(b.title));
}

export function getProject(slug: string) { return getAllProjects().find((project) => project.slug === slug); }
