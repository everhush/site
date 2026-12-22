import { getMarkdownPages, readMarkdownPage, type MarkdownMetadata } from "@/lib/markdown-content"
import { activity, contentHref, type ContentEntry } from "@/lib/content-tree"

export type PostMetadata = MarkdownMetadata & { slug: string }
export type Post = { metadata: PostMetadata; content: string }

export function getPostBySlug(slug: string): Post | undefined {
  const page = readMarkdownPage("posts", slug.split("/"))
  if (!page || page.metadata.draft) return undefined
  return { metadata: { ...page.metadata, slug }, content: page.content }
}
export async function getPosts(limit?: number): Promise<PostMetadata[]> {
  const posts = getMarkdownPages("posts").map(page => ({ ...page.metadata, slug: page.segments.join("/") }))
    .sort((a, b) => activity(b) - activity(a) || (Date.parse(b.date ?? "") || 0) - (Date.parse(a.date ?? "") || 0) || a.slug.localeCompare(b.slug))
  return limit === undefined ? posts : posts.slice(0, limit)
}
export function postEntry(post: PostMetadata): ContentEntry {
  const segments = post.slug.split("/")
  return {
    segments, href: contentHref("posts", segments), title: post.title ?? segments.at(-1) ?? post.slug,
    description: post.description, date: post.date, updated: post.updated, readtime: post.readtime,
  }
}
