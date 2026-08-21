"use client";
import { useEffect, useId, useState } from "react";

export function MermaidDiagram({ chart }: { chart: string }) {
  const id = `mermaid-${useId().replace(/:/g, "")}`;
  const [svg, setSvg] = useState("");
  useEffect(() => {
    let active = true;
    import("mermaid").then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: document.documentElement.dataset.theme === "dark" ? "dark" : "neutral", securityLevel: "strict", fontFamily: "inherit" });
      const result = await mermaid.render(id, chart);
      if (active) setSvg(result.svg);
    }).catch(() => setSvg(""));
    return () => { active = false; };
  }, [chart, id]);
  if (!svg) return <pre className="mermaid-fallback"><code>{chart}</code></pre>;
  return <div className="mermaid-diagram" aria-label="Diagramma" dangerouslySetInnerHTML={{ __html: svg }} />;
}
