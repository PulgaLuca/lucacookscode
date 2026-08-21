import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lucacookscode.com"),
  title: { default: "Luca Cooks Code", template: "%s · Luca Codes" },
  description: "Portfolio, projects and some crazy thoughts: software engineer, builder, no-sense ideas.",
  openGraph: { title: "Luca Cooks Codes", description: "Cooking some Software, Systems, Architectures and some crazy (hopes interesting things).", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Luca Cooks Codes", description: "Cooking some Software, Systems, Architectures and some crazy (hopes interesting things).", images: ["/og.png"] },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}})()`;
  return <html lang="it" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>{children}</body></html>;
}
