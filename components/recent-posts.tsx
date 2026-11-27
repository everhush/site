import Link from "next/link"
import Posts from "@/components/posts"
import { getPosts } from "@/lib/posts"

export default async function RecentPosts() {
  const posts = await getPosts(2)
  if (posts.length === 0) return null

  return (
    <section className="pb-24">
      <h2 className="mb-12 text-3xl font-bold">Recent posts</h2>
      <Posts posts={posts} />
      <Link href="/posts" className="link btn btn-ghost mt-8 inline-flex gap-2 underline-offset-2">
        All posts
      </Link>
    </section>
  )
}
