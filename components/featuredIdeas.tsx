import Link from "next/link"
import ContentHierarchy from "./contentHierarchy"
import { groupContent } from "@/lib/content-tree"
import { getIdeas, ideaEntry } from "@/lib/ideas"

export default function FeaturedIdeas() {
  const tree = groupContent(getIdeas().map(ideaEntry))
  if (!tree.count) return null
  return (
    <section className="mb-16 md:mb-20">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Ideas</h2>
        <Link href="/ideas" className="btn btn-ghost btn-sm rounded-xl">All ideas <span aria-hidden="true">→</span></Link>
      </div>
      <p className="mb-6">Explore proposed directions for future programs and contributions.</p>
      <ContentHierarchy tree={tree} />
    </section>
  )
}
