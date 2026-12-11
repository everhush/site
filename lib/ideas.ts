import { getMarkdownPages } from "@/lib/markdown-content"
import { compareEntries, contentHref, folderLabel, type ContentEntry } from "@/lib/content-tree"

export type Idea = ContentEntry & {
  program: string
  year: string
  slug: string
  placeholder: boolean
  tags: string[]
  content: string
}
export const programName = folderLabel
export function ideaHref(idea: Idea) { return idea.href }
export function getIdeas(): Idea[] {
  return getMarkdownPages("ideas").flatMap(page => {
    const [program, year, slug] = page.segments
    const { metadata, content } = page
    if (page.segments.length !== 3 || !/^[a-z0-9][a-z0-9-]*$/.test(program) || !/^\d{4}$/.test(year) || !/^[a-z0-9][a-z0-9-]*$/.test(slug) || !metadata.title) return []
    return [{
      program, year, slug, segments: page.segments, href: contentHref("ideas", page.segments),
      title: metadata.title, description: metadata.description ?? "",
      date: metadata.date, updated: metadata.updated, placeholder: metadata.placeholder === true, tags: metadata.tags ?? [], content,
      badges: [program === "gsoc" ? "GSoC" : programName(program), year, ...(metadata.placeholder ? ["Placeholder"] : []), ...(metadata.tags ?? [])],
    }]
  }).sort(compareEntries)
}
export function ideaEntry(idea: Idea): ContentEntry {
  const { segments, href, title, description, date, updated, badges } = idea
  return { segments, href, title, description, date, updated, badges }
}
