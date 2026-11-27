import Link from "next/link"
import { ideaHref, programName, type Idea } from "@/lib/ideas"

export default function IdeaGrid({ ideas }: { ideas: Idea[] }) {
  if (!ideas.length) return <p>No ideas published yet.</p>
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {ideas.map(idea => (
        <Link href={ideaHref(idea)} key={ideaHref(idea)} className="card site-card h-full">
          <div className="card-body">
            <h3 className="card-title text-lg">{idea.title}</h3>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-outline">{programName(idea.program)} {idea.year}</span>
              {idea.placeholder && <span className="badge badge-outline">Placeholder</span>}
            </div>
            <p className="leading-relaxed text-base-content/80">{idea.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
