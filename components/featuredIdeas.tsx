import Link from "next/link"
import IdeaGrid from "./ideaGrid"
import { getIdeas } from "@/lib/ideas"

export default function FeaturedIdeas() {
  const ideas = getIdeas().slice(0, 2)
  if (!ideas.length) return null
  return (
    <section className="mb-16 md:mb-20">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Ideas</h2>
        <Link href="/ideas" className="btn btn-ghost btn-sm rounded-xl">All ideas <span aria-hidden="true">→</span></Link>
      </div>
      <p className="mb-6">Explore proposed directions for future programs and contributions.</p>
      <IdeaGrid ideas={ideas} />
    </section>
  )
}
