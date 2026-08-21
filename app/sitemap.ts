import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://lucacookscode.com";
  return [{ url: base, lastModified: new Date(), priority: 1 }, { url: `${base}/blog`, lastModified: new Date(), priority: .8 }, ...getAllPosts().map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: new Date(`${post.date}T12:00:00`), priority: .7 }))];
}
