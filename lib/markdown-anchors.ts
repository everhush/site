import type { Root, RootContent } from "hast"

// Stable, deterministic Markdown heading IDs, including duplicate and non-Latin headings.
function plainText(node: Root | RootContent): string {
  if (node.type === "text") return node.value
  if (node.type === "element" && node.tagName === "img") return String(node.properties.alt ?? "")
  return "children" in node ? node.children.map(plainText).join("") : ""
}

export function markdownAnchors() {
  return (tree: Root) => {
    const used = new Set<string>()
    function reserve(node: Root | RootContent) {
      if (node.type === "element" && typeof node.properties.id === "string") used.add(node.properties.id)
      if ("children" in node) node.children.forEach(reserve)
    }
    function assign(node: Root | RootContent) {
      if (node.type === "element" && /^h[1-6]$/.test(node.tagName) && !node.properties.id) {
        const base = plainText(node).normalize("NFKC").toLowerCase()
          .replace(new RegExp("[^\\p{L}\\p{N}\\p{M}\\s_-]", "gu"), "").trim().replace(/\s+/g, "-") || "section"
        let id = base
        for (let n = 1; used.has(id); n++) id = base + "-" + n
        used.add(id)
        node.properties.id = id
      }
      if ("children" in node) node.children.forEach(assign)
    }
    reserve(tree)
    assign(tree)
  }
}
