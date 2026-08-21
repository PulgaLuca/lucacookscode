"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/date";
type PostPreview = Omit<Post, "content">;
export function BlogList({ posts }: { posts: PostPreview[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))];
  const visible = useMemo(() => category === "All" ? posts : posts.filter((post) => post.category === category), [category, posts]);
  return <><div className="filters" aria-label="Filter by category">{categories.map((item) => <button key={item} className={item === category ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="post-list">{visible.map((post, index) => <Link href={`/blog/${post.slug}`} className="post-row" key={post.slug}><span className="post-index">{String(index + 1).padStart(2, "0")}</span><div><p className="eyebrow">{post.category} · {post.readingTime}</p><h2>{post.title}</h2><p>{post.description}</p></div><time dateTime={post.date}>{formatDate(post.date)}</time></Link>)}</div></>;
}
