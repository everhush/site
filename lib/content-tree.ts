// Shared, filesystem-independent content hierarchy. Safe to use in client components.
export type ContentEntry = {
  segments: string[]
  href: string
  title: string
  description?: string
  date?: string
  updated?: string
  readtime?: number
  badges?: string[]
}
export type ContentGroup = {
  key: string
  label: string
  activity: number
  count: number
  groups: ContentGroup[]
  entries: ContentEntry[]
}
export function activity(entry: Pick<ContentEntry, "date" | "updated">): number {
  return Math.max(0, ...[entry.date, entry.updated].map(value => value ? Date.parse(value) || 0 : 0))
}
export function compareEntries(a: ContentEntry, b: ContentEntry): number {
  return activity(b) - activity(a) || a.title.localeCompare(b.title) || a.href.localeCompare(b.href)
}
export function folderLabel(segment: string): string {
  return segment === "gsoc" ? "Google Summer of Code (GSoC)" : segment.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
}
export function contentHref(section: string, segments: string[]): string {
  return "/" + section + "/" + segments.map(encodeURIComponent).join("/")
}
export function groupContent(entries: ContentEntry[], prefix: string[] = []): ContentGroup {
  const buckets = new Map<string, ContentEntry[]>()
  const direct: ContentEntry[] = []
  for (const entry of entries) {
    if (!prefix.every((segment, index) => entry.segments[index] === segment) || entry.segments.length <= prefix.length) continue
    if (entry.segments.length === prefix.length + 1) direct.push(entry)
    else {
      const segment = entry.segments[prefix.length]
      const bucket = buckets.get(segment) ?? []
      bucket.push(entry)
      buckets.set(segment, bucket)
    }
  }
  const groups = Array.from(buckets, ([segment, bucket]) => groupContent(bucket, [...prefix, segment]))
  groups.sort((a, b) => b.activity - a.activity || b.label.localeCompare(a.label, undefined, { numeric: true }) || a.key.localeCompare(b.key))
  return {
    key: prefix.join("/"),
    label: folderLabel(prefix.at(-1) ?? ""),
    activity: Math.max(0, ...direct.map(activity), ...groups.map(group => group.activity)),
    count: direct.length + groups.reduce((sum, group) => sum + group.count, 0),
    groups,
    entries: direct.sort(compareEntries),
  }
}
export function matchesContent(entry: ContentEntry, query: string): boolean {
  const needle = query.trim().toLowerCase()
  return !needle || [entry.title, entry.description, entry.date, entry.updated, ...entry.segments, ...entry.segments.map(folderLabel), ...(entry.badges ?? []), entry.badges?.join(" "), entry.segments.slice(0, -1).map(folderLabel).join(" ")].some(value => value?.toLowerCase().includes(needle))
}
