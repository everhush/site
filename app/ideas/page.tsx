import Link from "next/link"
import IdeaGrid from "@/components/ideaGrid"
import { getIdeas, programName } from "@/lib/ideas"

export default function IdeasPage() {
  const ideas = getIdeas()
  const groups = Array.from(new Set(ideas.map(idea => idea.program + "/" + idea.year)))
  return (
    <main className="space-y-10 py-10">
      <header className="text-center">
        <h1 className="text-5xl font-bold">Ideas</h1>
        <p className="mt-4">Proposed program ideas. GSoC participation is not confirmed.</p>
      </header>
      {groups.length === 0 && <p>No ideas published yet.</p>}
      {groups.map(group => {
        const [program, year] = group.split("/")
        return (
          <section className="space-y-6" key={group}>
            <h2 className="text-2xl font-bold"><Link href={"/ideas/" + group}>{programName(program)} {year}</Link></h2>
            <IdeaGrid ideas={ideas.filter(idea => idea.program === program && idea.year === year)} />
          </section>
        )
      })}
    </main>
  )
}
