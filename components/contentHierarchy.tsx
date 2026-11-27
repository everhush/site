import type { ContentGroup } from "@/lib/content-tree"
import ContentGrid from "./contentGrid"

function Branch({ group, expanded, columns }: { group: ContentGroup; expanded: boolean; columns: 1 | 2 }) {
  return (
    <details open={expanded} data-content-group={group.key} className="content-disclosure rounded-2xl border border-base-content/15 bg-base-100">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-4 font-semibold hover:bg-base-200/60 sm:px-5">
        <span className="min-w-0 break-words">{group.label}</span>
        <span className="flex shrink-0 items-center gap-3">
          <span className="text-sm font-normal text-base-content/70">{group.count}</span>
          <svg className="content-chevron size-4" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      </summary>
      <div className="space-y-3 border-t border-base-content/10 p-3 sm:p-4">
        <ContentHierarchy tree={group} expandFirst={expanded} columns={columns} />
      </div>
    </details>
  )
}
export default function ContentHierarchy({ tree, expandFirst = true, columns = 2 }: { tree: ContentGroup; expandFirst?: boolean; columns?: 1 | 2 }) {
  return (
    <div className="space-y-3">
      {tree.groups.map((group, index) => <Branch key={group.key} group={group} expanded={expandFirst && index === 0} columns={columns} />)}
      <ContentGrid entries={tree.entries} columns={columns} />
    </div>
  )
}
