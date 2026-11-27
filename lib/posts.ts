import fs from "node:fs"
import matter from "gray-matter"
import path from "node:path"
import { calculateReadTime } from "@/lib/utils"

const rootDirectory = path.join(process.cwd(), "content", "posts")
export type Post = { metadata: PostMetadata; content: string }
export type PostMetadata = {
  title?: string
  description?: string
  date?: string
  image?: string
  draft?: boolean
  slug: string
  readtime: number
}

export function getPostBySlug(slug: string): Post | undefined {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(slug)) return undefined
  try {
    const raw = fs.readFileSync(path.join(rootDirectory, slug, "page.md"), "utf8")
    const { data, content } = matter(raw)
    return { metadata: { ...data, slug, readtime: calculateReadTime(raw) }, content }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined
    throw error
  }
}

export async function getPosts(limit?: number): Promise<PostMetadata[]> {
  if (!fs.existsSync(rootDirectory)) return []
  const posts = fs.readdirSync(rootDirectory, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => getPostBySlug(entry.name)?.metadata)
    .filter((post): post is PostMetadata => Boolean(post && !post.draft))
    .sort((a, b) => new Date(b.date ?? "").getTime() - new Date(a.date ?? "").getTime())
  return limit === undefined ? posts : posts.slice(0, limit)
}
