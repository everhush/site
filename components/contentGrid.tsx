import type { ContentEntry } from "@/lib/content-tree"
import ContentCard from "./contentCard"

export default function ContentGrid({ entries, columns = 2 }: { entries: ContentEntry[]; columns?: 1 | 2 }) {
  if (!entries.length) return null
  return (
    <ul className={columns === 1 ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
      {entries.map(entry => <li key={entry.href} className="min-w-0"><ContentCard entry={entry} /></li>)}
    </ul>
  )
}
