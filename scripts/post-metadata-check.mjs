import assert from "node:assert/strict"
import { mkdirSync, writeFileSync, existsSync } from "node:fs"
import path from "node:path"
const mode = process.argv[2]
const root = "content/posts/gsoc/2027/ci-metadata-test/contributor"
const prefix = "/posts/gsoc/2027/ci-metadata-test/contributor"
const title = "Metadata regression fixture"
const description = "A complete test-only description"
if (mode === "prepare") {
  assert.ok(!existsSync(root), "Refuse to overwrite existing posts")
  for (const [slug, draft] of [["published",false],["draft",true]]) {
    const dir = path.join(root, slug)
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, "page.md"), '---\ntitle: "' + title + '"\ndescription: "' + description + '"\ndate: 2026-11-27\nupdated: 2026-11-29\ndraft: ' + draft + '\n---\n\n## Reproduction\n\nTest-only content, never committed or deployed.\n')
  }
} else if (mode === "verify") {
  const origin = "http://127.0.0.1:3000"
  const canonical = process.env.SITE_URL + prefix + "/published"
  let ready = false
  for (let i=0;i<40;i++) {
    try { if ((await fetch(origin)).ok) { ready=true; break } } catch {}
    await new Promise(r=>setTimeout(r,500))
  }
  assert.ok(ready)
  const post = await fetch(origin + prefix + "/published")
  assert.equal(post.status,200)
  const html = await post.text()
  assert.ok(html.includes("<title>" + title + " | "))
  for (const value of [
    'name="description" content="' + description + '"',
    'rel="canonical" href="' + canonical + '"',
    'property="og:title" content="' + title + '"',
    'property="og:description" content="' + description + '"',
    'property="og:url" content="' + canonical + '"',
    'property="og:type" content="article"',
    'id="reproduction"'
  ]) assert.ok(html.includes(value), value)
  assert.equal((await fetch(origin + prefix + "/draft")).status,404)
  for (const url of ["/sitemap.xml","/rss.xml"]) {
    const body = await (await fetch(origin+url)).text()
    assert.ok(body.includes(canonical),url+" missing published fixture")
    assert.ok(!body.includes(prefix+"/draft"),url+" leaks draft")
  }
  const index = await (await fetch(origin+"/posts")).text()
  assert.ok(index.includes(prefix+"/published"))
  assert.ok(!index.includes(prefix+"/draft"))
  console.log("Post metadata, canonical URL, Open Graph, anchor, sitemap, RSS and draft exclusion passed")
} else throw Error("Expected prepare or verify")
