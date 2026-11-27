import Link from "next/link"
import Posts from "@/components/posts"
import { getPosts } from "@/lib/posts"

export default async function RecentPosts() {
  const posts = await getPosts(2)
  if (posts.length === 0) return null

  return (
    <section className="mb-16 md:mb-20">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Recent posts</h2>
        <Link href="/posts" className="btn btn-ghost btn-sm rounded-xl">All posts <span aria-hidden="true">→</span></Link>
      </div>
      <Posts posts={posts} />
    </section>
  )
}
