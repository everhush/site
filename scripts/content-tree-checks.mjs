import assert from "node:assert/strict"
import { groupContent, matchesContent, contentHref } from "../lib/content-tree.ts"
import { formatDate } from "../lib/utils.ts"
const item = (segments, updated) => ({segments, title: segments.at(-1), href: contentHref("ideas", segments), updated})
const entries = [
  item(["gsoc","2027","one"],"2026-11-27"),
  item(["gsoc","2027","two"],"2026-11-26"),
  item(["gsoc","2026","older"],"2026-05-01"),
  item(["other-program","2025","old"],"2025-01-01"),
  item(["other-program","2024","recent"],"2026-12-01"),
]
const tree = groupContent(entries)
assert.equal(tree.count,5)
assert.deepEqual(tree.groups.map(x=>x.key),["other-program","gsoc"])
assert.deepEqual(tree.groups[0].groups.map(x=>x.key),["other-program/2024","other-program/2025"])
assert.deepEqual(tree.groups[1].groups.map(x=>x.key),["gsoc/2027","gsoc/2026"])
assert.equal(groupContent(entries,["gsoc","2027"]).entries.length,2)
assert.equal(groupContent([item(["gsoc","2026","a"]),item(["gsoc","2027","b"])]).groups[0].groups[0].key,"gsoc/2027")
assert.ok(matchesContent(entries[0],"gsoc"))
assert.ok(!matchesContent(entries[0],"nonexistent"))
const blog = groupContent([{...item(["series","part-one"],"2026-01-01"),href:"/posts/series/part-one"},item(["standalone"])])
assert.equal(blog.groups[0].key,"series")
assert.equal(blog.entries.length,1)
console.log("Shared content hierarchy: activity ordering, nested folders, search and standalone entries passed")

// Markdown publication dates are normalized to midnight UTC, not local instants.
for (const zone of ["America/Los_Angeles", "Asia/Kolkata", "UTC"]) {
  process.env.TZ = zone
  assert.equal(formatDate("2027-01-01T00:00:00.000Z"), "January 1, 2027", zone)
}
