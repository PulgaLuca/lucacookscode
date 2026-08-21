import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Markdown } from "@/components/markdown";
import { getAllProjects, getProject } from "@/lib/projects";

export function generateStaticParams() { return getAllProjects().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const project = getProject(slug); if (!project) return {};
  return { title: project.title, description: project.description };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = getProject(slug); if (!project) notFound();
  return <><div className="shell"><Header /></div><main><article className="article shell"><Link href="/projects" className="back-link"><ArrowLeft size={17} /> Projects</Link><header className="article-header"><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p>{project.description}</p><a className="button about-github" href={project.href} target="_blank" rel="noreferrer"><Github size={18} /> View on GitHub <ArrowUpRight size={17} /></a></header><Markdown content={project.content} /></article></main><Footer /></>;
}
