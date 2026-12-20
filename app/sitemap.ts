import type { MetadataRoute } from "next"
import { getIdeas } from "@/lib/ideas"
import { getPosts } from "@/lib/posts"
import { contentHref } from "@/lib/content-tree"
import { siteOrigin } from "@/lib/site-origin"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteOrigin()
  const routes = new Map<string, MetadataRoute.Sitemap[number]>()
  function add(route: string, updated?: string) {
    const url = new URL(route, origin).href
    const previous = routes.get(url)
    const lastModified = updated && (!previous?.lastModified || new Date(updated) > new Date(previous.lastModified)) ? updated : previous?.lastModified
    routes.set(url, { url, ...(lastModified ? { lastModified } : {}) })
  }
  for (const route of ["/", "/projects", "/ideas", "/posts", "/ai-policy"]) add(route)
  for (const idea of getIdeas()) {
    if (idea.placeholder) continue
    for (let i = 1; i <= idea.segments.length; i++) add(contentHref("ideas", idea.segments.slice(0, i)), idea.updated ?? idea.date)
  }
  for (const post of await getPosts()) {
    const segments = post.slug.split("/")
    for (let i = 1; i <= segments.length; i++) add(contentHref("posts", segments.slice(0, i)), post.updated ?? post.date)
  }
  return Array.from(routes.values())
}
