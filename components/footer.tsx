import { siteConfig } from "@/data/site";
export function Footer() { return <footer className="footer shell"><p>pls no scalability, maintenability, extendability for a blog post, I'm just cooking something, trying to not burn it</p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><span>© {new Date().getFullYear()} {siteConfig.name}</span></footer>; }
