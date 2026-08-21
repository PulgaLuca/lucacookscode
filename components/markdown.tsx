/* eslint-disable @next/next/no-img-element */
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { MermaidDiagram } from "./mermaid-diagram";

export function Markdown({ content }: { content: string }) {
  return <div className="article-body"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={{ a: ({ href, children }) => <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{children}</a>, img: ({ src, alt }) => <figure><img src={src} alt={alt ?? ""} loading="lazy" /><figcaption>{alt}</figcaption></figure>, code: ({ className, children, ...props }) => className === "language-mermaid" ? <MermaidDiagram chart={String(children).trim()} /> : <code className={className} {...props}>{children}</code> }}>{content}</ReactMarkdown></div>;
}
