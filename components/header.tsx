import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
export function Header() { return <header className="site-header"><Link href="/" className="brand" aria-label="Vai alla home"><span className="brand-mark">L</span><span>Luca Cooks Code</span></Link><nav aria-label="Navigazione principale"><Link href="/projects">Ideas</Link><Link href="/blog">Blog</Link><Link href="/#who-i-am">Who I think I Am</Link></nav><ThemeToggle /></header>; }
