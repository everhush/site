import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3000"
const config = readFileSync(new URL("../config.tsx", import.meta.url), "utf8")
const name = config.match(/export const siteName = "([^"]+)"/)?.[1]
assert.ok(name, "Organization display name must be set in config")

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
assert.ok(home.includes("Featured Projects"))
assert.ok(home.includes("Color theme"))
assert.ok(!home.includes("Source code (AGPL)"))
for (const path of ["/projects", "/posts", "/ideas", "/ideas/gsoc", "/ideas/gsoc/2027", "/ideas/gsoc/2027/agent-platform", "/ideas/gsoc/2027/collaboration-workspace", "/logo.svg"]) await get(path)
await get("/ideas/gsoc/2027/nonexistent-idea", 404)
const manifest = await (await get("/manifest.webmanifest")).json()
assert.equal(manifest.name, name)
assert.equal(manifest.short_name, name)
const rss = await get("/rss.xml")
assert.match(rss.headers.get("content-type") ?? "", /application\/rss\+xml/)
assert.ok((await rss.text()).includes("<rss"))
console.log("Production route and metadata smoke checks passed")
