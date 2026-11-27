"use client"

import { useState } from "react"
import { groupContent, matchesContent, type ContentEntry } from "@/lib/content-tree"
import ContentHierarchy from "./contentHierarchy"

export default function ContentSearch({ entries, label, prefix = [], columns = 2 }: { entries: ContentEntry[]; label: string; prefix?: string[]; columns?: 1 | 2 }) {
  const [query, setQuery] = useState("")
  const filtered = entries.filter(entry => matchesContent(entry, query))
  const tree = groupContent(filtered, prefix)
  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <input type="search" aria-label={"Search " + label} placeholder={"Search " + label + "..."} className="input w-full max-w-xl rounded-xl" value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      {tree.count ? <ContentHierarchy key={query} tree={tree} columns={columns} /> : <p className="text-center">{entries.length ? "No matching " + label + "." : "No " + label + " published yet."}</p>}
    </div>
  )
}
