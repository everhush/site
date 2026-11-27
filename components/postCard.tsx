import Link from "next/link"
import type { PostMetadata } from "@/lib/posts"
import { formatDate } from "@/lib/utils"

export default function PostCard({ title, description, date, slug, readtime }: PostMetadata) {
  return (
    <Link className="card site-card h-full" href={`/posts/${slug}`}>
      <div className="card-body gap-3">
        <h3 className="card-title text-lg">{title ?? slug}</h3>
        <p className="text-sm text-base-content/70">{date ? formatDate(date) + " · " : ""}{readtime} min read</p>
        {description && <p className="leading-relaxed text-base-content/80">{description}</p>}
      </div>
    </Link>
  )
}
