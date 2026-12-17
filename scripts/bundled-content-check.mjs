import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const { ideas, siteUrl } = JSON.parse(readFileSync("lib/generated/content.json", "utf8"))
const origin = "http://127.0.0.1:3000"
assert.ok(ideas.length, "Bundled published ideas must exist")
for (let attempt = 0; attempt < 40; attempt++) {
  try { if ((await fetch(origin)).ok) break } catch {}
  await new Promise(resolve => setTimeout(resolve, 500))
}
async function get(path, status = 200) {
  const res = await fetch(origin + path)
  assert.equal(res.status, status, path)
  return res.text()
}
const [home, index, sitemap, rss] = await Promise.all(["/", "/ideas", "/sitemap.xml", "/rss.xml"].map(path => get(path)))
for (const idea of ideas) {
  const route = "/ideas/" + idea.segments.map(encodeURIComponent).join("/")
  assert.ok(home.includes(route) && index.includes(route) && sitemap.includes(route), route + " must remain listed without source Markdown")
  await get(route)
}
await get("/ideas/gsoc/2027/organization-devops", 404)
assert.ok(rss.includes("<link>" + (siteUrl || "http://localhost:3000") + "/posts</link>"))
console.log("Published idea pages, sitemap, and RSS survive without the content directory")
