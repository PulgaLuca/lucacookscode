import { load } from "js-yaml";

export type Post = { slug: string; title: string; description: string; date: string; category: string; tags: string[]; readingTime: string; featured: boolean; content: string };

const modules = import.meta.glob("/content/posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function readingTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 210))} min`;
}

export function getAllPosts(): Post[] {
  return Object.entries(modules).map(([path, raw]) => {
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    const data = (frontmatter ? load(frontmatter[1]) : {}) as Record<string, unknown>;
    const content = frontmatter ? raw.slice(frontmatter[0].length) : raw;
    const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? "post";
    return { slug, title: String(data.title ?? slug), description: String(data.description ?? ""), date: String(data.date ?? "1970-01-01"), category: String(data.category ?? "Note"), tags: Array.isArray(data.tags) ? data.tags.map(String) : [], featured: Boolean(data.featured), readingTime: readingTime(content), content };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) { return getAllPosts().find((post) => post.slug === slug); }
