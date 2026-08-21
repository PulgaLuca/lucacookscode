import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Markdown } from "@/components/markdown";
import { getAllPosts, getPost } from "@/lib/posts";
import { formatDate } from "@/lib/date";

export function generateStaticParams() { return getAllPosts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = getPost(slug); if (!post) return {};
  return { title: post.title, description: post.description, openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date, images: [] }, twitter: { card: "summary", title: post.title, description: post.description, images: [] } };
}
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = getPost(slug); if (!post) notFound();
  return <><div className="shell"><Header /></div><main><article className="article shell"><Link href="/blog" className="back-link"><ArrowLeft size={17} /> Articles</Link><header className="article-header"><p className="eyebrow">{post.category} · {post.readingTime}</p><h1>{post.title}</h1><p>{post.description}</p><time dateTime={post.date}>{formatDate(post.date)}</time></header><Markdown content={post.content} /><aside className="article-contact"><div><p className="eyebrow">Chat with me</p><h2>Some questions, some doubts<br />or some lateral thinking about this?</h2><p>Ping me!</p></div><ContactForm subject={post.title} /></aside></article></main><Footer /></>;
}
