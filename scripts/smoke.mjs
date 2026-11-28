import assert from "node:assert/strict"
import { readFileSync, readdirSync, existsSync } from "node:fs"
import { execFileSync } from "node:child_process"
import path from "node:path"
import matter from "gray-matter"

const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3000"
const config = readFileSync(new URL("../config.tsx", import.meta.url), "utf8")
const name = config.match(/export const siteName = "([^"]+)"/)?.[1]
assert.ok(name, "Organization display name must be set in config")
try {
  const duplicated = execFileSync("git", ["grep", "-inF", name, "--", "app", "components", "lib", "public", "package.json", "package-lock.json", ":(exclude)public/logo.svg"], { encoding: "utf8" })
  assert.fail("Display name repeated outside config.tsx:\n" + duplicated)
} catch (error) {
  if (error.status !== 1) throw error
}

function pages(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) return pages(file)
    if (entry.name !== "page.md") return []
    const { data } = matter(readFileSync(file, "utf8"))
    return data.draft ? [] : [file]
  })
}

async function get(path, expected = 200) {
  const response = await fetch(new URL(path, origin))
  assert.equal(response.status, expected, path)
  return response
}

let ready = false
for (let i = 0; i < 40; i++) {
  try { if ((await fetch(origin)).ok) { ready = true; break } } catch {}
  await new Promise(resolve => setTimeout(resolve, 500))
}
assert.ok(ready, "Production server did not become ready")

const home = await (await get("/")).text()
assert.ok(home.includes(name))
const organizationUrl = config.match(/export const organizationUrl = "([^"]+)"/)?.[1]
const sourceUrl = config.match(/export const sourceUrl = "([^"]+)"/)?.[1]
assert.ok(organizationUrl && sourceUrl, "Organization and source URLs must be configured")
assert.ok(home.includes(`href="${organizationUrl}"`), "Homepage GitHub organization link")
const discordUrl = config.match(/id: "discord", label: "Discord", href: "([^"]+)"/)?.[1]
assert.ok(discordUrl, "Discord invite configured")
assert.ok(home.includes(`href="${discordUrl}"`), "Homepage Discord community link")
assert.ok((await (await get("/projects")).text()).includes(`href="${sourceUrl}"`), "Projects website source link")
assert.equal(home.includes(">Recent posts<"), pages("content/posts").length > 0, "Recent posts visibility")
assert.ok(home.includes("Color theme"))
assert.ok(!home.includes("Source code (AGPL)"))
for (const route of ["/projects", "/posts", "/ideas", "/logo.svg"]) await get(route)
const ideaRoutes = new Set()
for (const file of pages("content/ideas")) {
  const parts = path.relative("content/ideas", path.dirname(file)).split(path.sep)
  if (parts.length !== 3) continue
  for (let n = 1; n <= parts.length; n++) ideaRoutes.add("/ideas/" + parts.slice(0, n).join("/"))
}
for (const route of ideaRoutes) await get(route)
const postRoutes = new Set()
for (const file of pages("content/posts")) {
  const parts = path.relative("content/posts", path.dirname(file)).split(path.sep)
  for (let n = 1; n <= parts.length; n++) postRoutes.add("/posts/" + parts.slice(0,n).map(encodeURIComponent).join("/"))
}
for (const route of postRoutes) await get(route)
await get("/ideas/gsoc/2027/nonexistent-idea", 404)
const manifest = await (await get("/manifest.webmanifest")).json()
assert.equal(manifest.name, name)
assert.equal(manifest.short_name, name)
const logoPath = config.match(/export const siteImage = "([^"]+)"/)?.[1]
const tagline = config.match(/export const siteTagline = "([^"]+)"/)?.[1]
assert.ok(logoPath && tagline)
assert.ok(home.includes(tagline), "Homepage tagline")
assert.ok(home.includes(`href="${logoPath}"`), "Favicon uses the approved logo")
assert.ok(manifest.icons.some(icon => icon.src === logoPath && icon.type === "image/svg+xml"), "Manifest uses approved logo")
const logoResponse = await get(logoPath)
assert.match(logoResponse.headers.get("content-type") ?? "", /image\/svg\+xml/)
assert.equal(await logoResponse.text(), readFileSync(path.join("public", logoPath), "utf8"), "Served SVG matches committed source")
assert.match(readFileSync(path.join("public", logoPath), "utf8"), /<title[^>]*>Everhush Aeon/)

const rss = await get("/rss.xml")
assert.match(rss.headers.get("content-type") ?? "", /application\/rss\+xml/)
assert.ok((await rss.text()).includes("<rss"))
console.log("Production route and metadata smoke checks passed")
