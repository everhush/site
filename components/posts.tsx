import type { PostMetadata } from "@/lib/posts"
import { contentHref } from "@/lib/content-tree"
import ContentGrid from "./contentGrid"

export default function Posts({ posts }: { posts: PostMetadata[] }) {
  return <ContentGrid columns={1} entries={posts.map(post => ({
    segments: post.slug.split("/"), href: contentHref("posts", post.slug.split("/")), title: post.title ?? post.slug,
    description: post.description, date: post.date, updated: post.updated, readtime: post.readtime,
  }))} />
}
