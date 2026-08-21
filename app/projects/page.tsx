import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects", description: "Selected software, infrastructure and architecture projects by Luca Pulga." };

export default function ProjectsPage() {
  const projects = getAllProjects();
  return <><div className="shell"><Header /></div><main className="shell page-main"><header className="page-intro"><p className="eyebrow">Selected work / projects</p><h1>Things I build,<br /><em>systems I explore.</em></h1><p>A concise map of the software, infrastructure and product experiments I work on.</p></header><div className="project-list">{projects.map((project, index) => <Link href={`/projects/${project.slug}`} className="project-list-item" key={project.slug}><span className="post-index">{String(index + 1).padStart(2, "0")}</span><div><p className="eyebrow">{project.category}</p><h2>{project.title}</h2><p>{project.description}</p><ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div><ArrowUpRight size={20} /></Link>)}</div></main><Footer /></>;
}
