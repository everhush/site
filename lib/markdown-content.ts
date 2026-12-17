import bundled from "@/lib/generated/content.json"
import matter from "gray-matter"
import { calculateReadTime } from "@/lib/utils"

export type MarkdownMetadata = {
  title?: string
  description?: string
  date?: string
  updated?: string
  image?: string
  draft?: boolean
  placeholder?: boolean
  tags?: string[]
  readtime: number
}
export type MarkdownPage = { segments: string[]; metadata: MarkdownMetadata; content: string }
const validSegment = (value: string) => /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(value)
const stringValue = (value: unknown) => typeof value === "string" ? value : undefined
function dateValue(value: unknown): string | undefined {
  const date = value instanceof Date ? value : typeof value === "string" ? new Date(value) : undefined
  return date && Number.isFinite(date.getTime()) ? date.toISOString() : undefined
}

export function readMarkdownPage(section: "posts" | "ideas", segments: string[]): MarkdownPage | undefined {
  if (!segments.length || !segments.every(validSegment)) return undefined
  const page = bundled[section].find(page => page.segments.length === segments.length && page.segments.every((segment, index) => segment === segments[index]))
  if (!page) return undefined
  return parsePage(page.segments, page.raw)
}

function parsePage(segments: string[], raw: string): MarkdownPage {
  const { data, content } = matter(raw)
  return {
    segments,
    metadata: {
      title: stringValue(data.title),
      description: stringValue(data.description),
      date: dateValue(data.date),
      updated: dateValue(data.updated),
      image: stringValue(data.image),
      draft: data.draft === true,
      placeholder: data.placeholder === true,
      tags: Array.isArray(data.tags) ? Array.from(new Set<string>(data.tags.filter((tag: unknown): tag is string => typeof tag === "string" && tag.trim().length > 0).map((tag: string) => tag.trim()))) : undefined,
      readtime: calculateReadTime(content),
    },
    content,
  }
}

export function getMarkdownPages(section: "posts" | "ideas"): MarkdownPage[] {
  return bundled[section].map(page => parsePage(page.segments, page.raw)).filter(page => !page.metadata.draft)
}
