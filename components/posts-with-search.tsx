import ContentSearch from "./contentSearch"
import { postEntry, type PostMetadata } from "@/lib/posts"

export default function PostsWithSearch({ posts }: { posts: PostMetadata[] }) {
  return (
    <main className="space-y-10 py-10">
      <header className="text-center"><h1 className="text-5xl font-bold">Posts</h1></header>
      <ContentSearch entries={posts.map(postEntry)} label="posts" columns={1} />
    </main>
  )
}
