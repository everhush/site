import Link from "next/link"
import type { ContentEntry } from "@/lib/content-tree"
import { formatDate } from "@/lib/utils"

export default function ContentCard({ entry }: { entry: ContentEntry }) {
  return (
    <Link className="card site-card h-full min-w-0" href={entry.href}>
      <div className="card-body min-w-0 gap-3">
        <h3 className="card-title text-lg break-words">{entry.title}</h3>
        {!!entry.badges?.length && <div className="flex min-w-0 flex-wrap items-start gap-2">
          {entry.badges.map(badge => <span className="badge badge-outline content-badge" key={badge}>{badge}</span>)}
        </div>}
        {(entry.date || entry.readtime !== undefined) && <p className="text-sm text-base-content/70">
          {[entry.date && formatDate(entry.date), entry.readtime !== undefined && entry.readtime + " min read"].filter(Boolean).join(" · ")}
        </p>}
        {entry.description && <p data-content-description="" className="whitespace-normal break-words leading-relaxed text-base-content/80">{entry.description}</p>}
      </div>
    </Link>
  )
}
