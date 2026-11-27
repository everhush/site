import Link from "next/link"
import IdeaGrid from "./ideaGrid"
import { getIdeas } from "@/lib/ideas"

export default function FeaturedIdeas() {
  const ideas = getIdeas().slice(0, 2)
  if (!ideas.length) return null
  return (
    <section className="pb-24">
      <h2 className="mb-12 text-3xl font-bold">Ideas</h2>
      <p className="mb-6">Explore proposed directions for future programs and contributions.</p>
      <IdeaGrid ideas={ideas} />
      <Link href="/ideas" className="link btn btn-ghost mt-8 inline-flex gap-2 underline-offset-2">All ideas</Link>
    </section>
  )
}
