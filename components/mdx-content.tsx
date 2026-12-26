"use client"

import { isValidElement, useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react"
import { useTheme } from "next-themes"
import ReactMarkdown from "react-markdown"
import rehypeKatex from "rehype-katex"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import "katex/dist/katex.min.css"
import { markdownAnchors } from "@/lib/markdown-anchors"

function MermaidDiagram({ source }: { source: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const attempt = useRef(0)
  const { resolvedTheme } = useTheme()
  const palette = resolvedTheme === "light" || resolvedTheme === "cupcake" ? "default" : "dark"
  const [result, setResult] = useState<{ svg: string; failed: boolean }>({ svg: "", failed: false })

  useEffect(() => {
    let active = true
    const renderId = "mermaid-" + id + "-" + ++attempt.current
    async function render() {
      // Ordinary Markdown should not load the diagram renderer.
      const { default: mermaid } = await import("mermaid")
      if (!active) return
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: palette, flowchart: { htmlLabels: false } })
      const { svg } = await mermaid.render(renderId, source.trim())
      if (!active) return
      const template = document.createElement("template")
      template.innerHTML = svg
      const image = template.content.querySelector("svg")
      if (!image) throw new Error("Mermaid did not return an SVG")
      const naturalWidth = image.viewBox.baseVal.width
      if (Number.isFinite(naturalWidth) && naturalWidth > 0) {
        image.style.setProperty("--diagram-min-readable-width", `${Math.ceil(naturalWidth * 0.8)}px`)
      }
      if (!image.hasAttribute("aria-label") && !image.hasAttribute("aria-labelledby")) {
        image.setAttribute("aria-label", "Architecture flowchart")
      }
      setResult({ svg: image.outerHTML, failed: false })
    }
    void render().catch((error: unknown) => {
      if (active) {
        console.error("Mermaid rendering failed", error)
        setResult({ svg: "", failed: true })
      }
    })
    return () => { active = false }
  }, [id, palette, source])

  return (
    <div
      className="mermaid-diagram not-prose my-6 rounded-xl border border-base-content/15 p-3 sm:p-5"
      role="region"
      aria-label="Architecture diagram, scroll horizontally if needed"
      tabIndex={0}
      data-mermaid-state={result.failed ? "error" : result.svg ? "ready" : "loading"}
    >
      {result.svg
        ? <div className="mermaid-graphic" dangerouslySetInnerHTML={{ __html: result.svg }} />
        : <div><p className="mb-2 text-sm">{result.failed ? "Diagram unavailable. Mermaid source:" : "Loading diagram…"}</p><pre className="whitespace-pre-wrap text-xs"><code>{source}</code></pre></div>}
    </div>
  )
}

function MarkdownPre({ children, node: _node, ...props }: ComponentProps<"pre"> & { node?: unknown }) {
  if (isValidElement<{ className?: string; children?: ReactNode }>(children) && children.props.className?.split(" ").includes("language-mermaid")) {
    return <MermaidDiagram source={String(children.props.children ?? "")} />
  }
  return <pre {...props}>{children}</pre>
}

export default function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[markdownAnchors, rehypeKatex]}
      components={{ pre: MarkdownPre }}
    >
      {source}
    </ReactMarkdown>
  )
}
