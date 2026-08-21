import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BlogList } from "@/components/blog-list";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog", description: "Notes on Software, Systems, Abstraction and all my crazyness" };
export default function BlogPage() {
  const posts = getAllPosts().map((post) => ({ slug: post.slug, title: post.title, description: post.description, date: post.date, category: post.category, tags: post.tags, readingTime: post.readingTime, featured: post.featured }));
  return <><div className="shell"><Header /></div><main className="shell page-main"><header className="page-intro"><p className="eyebrow">Field notes/most recent</p><h1>In-progress ideas,<br /><em>unsculpted realities.</em></h1><p>Notes on Software, Systems, Abstraction and all my crazyness</p></header><BlogList posts={posts} /></main><Footer /></>;
}
