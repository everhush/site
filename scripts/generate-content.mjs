import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const validSegment = value => /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(value)
function collect(section) {
  const root = path.resolve("content", section)
  function walk(segments) {
    const directory = path.join(root, ...segments)
    const entries = readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
    const pages = []
    if (segments.length && entries.some(entry => entry.isFile() && entry.name === "page.md")) {
      const raw = readFileSync(path.join(directory, "page.md"), "utf8")
      if (matter(raw).data.draft !== true) pages.push({ segments, raw })
    }
    for (const entry of entries) {
      if (entry.isDirectory() && validSegment(entry.name)) pages.push(...walk([...segments, entry.name]))
    }
    return pages
  }
  return existsSync(root) ? walk([]) : []
}

const ideas = collect("ideas")
const posts = collect("posts")
const aiPolicy = readFileSync("AI_POLICY.md", "utf8")
if (!aiPolicy.trim()) throw new Error("AI usage policy is empty")
if (!ideas.length) throw new Error("No published ideas found during content generation")
const siteUrl = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "")
mkdirSync("lib/generated", { recursive: true })
writeFileSync("lib/generated/content.json", JSON.stringify({ ideas, posts, aiPolicy, siteUrl }) + "\n")
console.log(`Bundled ${ideas.length} published ideas and ${posts.length} published posts`)
