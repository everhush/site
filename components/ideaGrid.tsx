import Link from "next/link"
import { ideaHref, programName, type Idea } from "@/lib/ideas"

export default function IdeaGrid({ ideas }: { ideas: Idea[] }) {
  if (!ideas.length) return <p>No ideas published yet.</p>
  return (
    <div className="grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:mx-auto md:px-0 lg:grid-cols-3">
      {ideas.map(idea => (
        <Link href={ideaHref(idea)} key={ideaHref(idea)} className="card border-2 border-transparent shadow-md hover:border-primary focus-visible:border-primary">
          <div className="card-body">
            <h3 className="card-title">{idea.title}</h3>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-outline">{programName(idea.program)} {idea.year}</span>
              {idea.placeholder && <span className="badge badge-outline">Placeholder</span>}
            </div>
            <p>{idea.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
