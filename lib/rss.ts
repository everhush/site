import { Feed } from "feed"
import { siteName, siteDescription, siteImage } from "@/config"
import { getPosts } from "@/lib/posts"
import { contentHref } from "@/lib/content-tree"

export async function getRSS(origin: string) {
  const feed = new Feed({
    title: siteName, description: siteDescription, id: origin + "/posts", link: origin + "/posts",
    language: "en", image: origin + siteImage, favicon: origin + siteImage,
    copyright: siteName,
  })
  for (const post of await getPosts()) {
    const date = new Date(post.date ?? "")
    if (Number.isNaN(date.getTime())) continue
    const link = origin + contentHref("posts", post.slug.split("/"))
    feed.addItem({ id: link, title: post.title ?? post.slug, description: post.description, link, author: [{ name: siteName }], date })
  }
  return feed.rss2()
}
