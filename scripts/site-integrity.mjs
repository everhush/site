import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync } from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const root = process.env.BROWSER_TEST_ROOT
assert.ok(root, "Set BROWSER_TEST_ROOT")
const require = createRequire(path.join(root, "package.json"))
const { chromium } = require("playwright")
const axe = require.resolve("axe-core/axe.min.js")
const origin = new URL(process.env.TEST_ORIGIN || "http://127.0.0.1:3000").origin
const out = "test-results/site-integrity"
mkdirSync(out, { recursive: true })
const routes = new Set(["/", "/projects", "/ideas", "/posts", "/ai-policy", "/~offline"])
const docs = new Map()
const hidden = []
function walk(section, dir) {
  if (!existsSync(dir)) return
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name)
    if (item.isDirectory()) { walk(section, file); continue }
    if (item.name !== "page.md") continue
    const segments = path.relative("content/" + section, dir).split(path.sep)
    const { data, content } = matter(readFileSync(file, "utf8"))
    const route = "/" + section + "/" + segments.map(encodeURIComponent).join("/")
    if (data.draft) { hidden.push(route); continue }
    if (section === "ideas") {
      assert.equal(segments.length, 3, "Invalid idea path: " + file)
      assert.ok(!data.placeholder, "Public placeholder: " + file)
    }
    docs.set(route, { title: data.title, description: data.description, content })
    for (let n = 1; n <= segments.length; n++) routes.add("/" + section + "/" + segments.slice(0, n).map(encodeURIComponent).join("/"))
  }
}
walk("ideas", "content/ideas")
walk("posts", "content/posts")
const browser = await chromium.launch({ headless: true })
const results = []
const failures = []
const targets = new Map()
const external = new Set()
const checked = new Map()
const error = (where, message) => failures.push(where + ": " + message)

try {
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" })
    const page = await context.newPage()
    let current = ""
    page.on("pageerror", e => error(current, e.message))
    page.on("response", res => {
      if (res.url().startsWith(origin + "/_next/") && res.status() >= 400) error(current, "Asset " + res.status() + " " + res.url())
    })
    for (const route of routes) {
      current = width + "px " + route
      const response = await page.goto(origin + route, { waitUntil: "load" })
      if (response?.status() !== 200) { error(current, "HTTP " + response?.status()); continue }
      await page.evaluate(() => document.fonts.ready)
      const sourceDoc = docs.get(route)
      if (sourceDoc && /^(?:~~~|```)mermaid\s*$/m.test(sourceDoc.content)) {
        try { await page.locator('[data-mermaid-state="ready"] svg').first().waitFor({ timeout: 15000 }) }
        catch { error(current, "Mermaid diagram did not render") }
      }
      if (route.startsWith("/ideas/") || route.startsWith("/posts/")) {
        const back = page.locator("main .back-navigation a")
        if (await back.count() !== 1) error(current, "Expected one shared back-navigation link")
      }
      const info = await page.evaluate(() => {
        const ids = Array.from(document.querySelectorAll("[id]"), el => el.id)
        const references = []
        for (const el of document.querySelectorAll("[aria-labelledby],[aria-describedby],[aria-controls],[aria-owns],[aria-activedescendant],[aria-details],[aria-errormessage],label[for]")) {
          for (const attr of ["aria-labelledby","aria-describedby","aria-controls","aria-owns","aria-activedescendant","aria-details","aria-errormessage","for"]) {
            const value = el.getAttribute(attr)
            if (value) for (const id of value.trim().split(/\s+/)) references.push({ attr, id })
          }
        }
        return {
          ids, references,
          headings: Array.from(document.querySelectorAll("main h1, main article.prose :is(h1,h2,h3,h4,h5,h6)"), el => ({ text: el.textContent.trim(), id: el.id, tag: el.tagName })),
          links: Array.from(document.querySelectorAll("a[href]"), el => ({ href: el.href, raw: el.getAttribute("href"), text: el.textContent.trim(), label: el.getAttribute("aria-label") })),
          articleLinks: Array.from(document.querySelectorAll("article.prose a[href]"), el => el.href),
          articleImages: Array.from(document.querySelectorAll("article.prose img[src]"), el => el.src),
          main: document.querySelectorAll("main").length,
          nav: document.querySelectorAll('nav[aria-label="Main navigation"]').length,
          scrollWidth: document.documentElement.scrollWidth,
          viewport: document.documentElement.clientWidth,
          images: Array.from(document.images, img => ({ src: img.currentSrc || img.src, ok: img.complete && img.naturalWidth > 0, lazy: img.loading === "lazy" }))
        }
      })
      const ids = new Set(info.ids)
      if (ids.size !== info.ids.length || ids.has("")) error(current, "Duplicate or empty DOM IDs: " + JSON.stringify(info.ids))
      for (const { attr, id } of info.references) if (!ids.has(id)) error(current, attr + " references missing ID " + id)
      if (info.main !== 1 || info.nav !== 1) error(current, "Expected one main and one navigation landmark")
      if (info.headings.filter(h => h.tag === "H1").length !== 1) error(current, "Expected one H1")
      if (info.scrollWidth > info.viewport + 1) error(current, "Horizontal overflow " + info.scrollWidth + "/" + info.viewport)
      for (const img of info.images) if (!img.ok && !img.lazy) error(current, "Image failed " + img.src)
      // Verify the full card description on every index, including the home page.
      if (route === "/" || route === "/ideas" || route === "/ideas/gsoc" || route === "/ideas/gsoc/2027") {
        for (const [href, idea] of docs) {
          if (!href.startsWith("/ideas/") || !idea.description) continue
          const card = page.locator('main a[href="' + href + '"]')
          const description = card.locator("[data-content-description]")
          if (await description.count() !== 1) { error(current, "Missing card description: " + href); continue }
          if ((await description.textContent()) !== idea.description) error(current, "Truncated card description: " + href)
          const clipped = await description.evaluate(el => {
            const style = getComputedStyle(el)
            return el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 ||
              (style.webkitLineClamp !== "none" && style.webkitLineClamp !== "") || style.textOverflow === "ellipsis"
          })
          if (clipped) error(current, "Clipped card description: " + href)
        }
      }
      const doc = docs.get(route)
      if (doc) {
        if (route.startsWith("/ideas/") && doc.description) {
          const repeated = await page.locator("main > header").textContent()
          if (repeated?.includes(doc.description)) error(current, "Idea metadata duplicated in article header")
        }
        if (doc.title && !info.headings.some(h => h.tag === "H1" && h.text === doc.title)) error(current, "Incorrect Markdown title")
        for (const h of info.headings.filter(h => h.tag !== "H1")) if (!h.id || !ids.has(h.id)) error(current, "Missing Markdown heading ID: " + h.text)
        const expectedLinks = [...doc.content.matchAll(/(?<!!)\[[^\]\n]+\]\((https?:\/\/[^\s)]+|#[^\s)]+|\/[^\s)]+)\)/g)].map(m => new URL(m[1], origin + route).href)
        for (const link of expectedLinks) if (!info.articleLinks.includes(link)) error(current, "Markdown hyperlink missing: " + link)
        const expectedImages = [...doc.content.matchAll(/!\[[^\]\n]*\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g)].map(m => new URL(m[1], origin + route).href)
        for (const image of expectedImages) if (!info.articleImages.includes(image)) error(current, "Markdown image missing: " + image)
        if (!info.headings.some(h => h.tag === "H2") && route.startsWith("/ideas/")) error(current, "Missing rendered idea sections")
      }
      for (const link of info.links) {
        if (!link.raw || !link.text && !link.label) error(current, "Empty link destination or accessible name " + JSON.stringify(link))
        const url = new URL(link.href)
        if (url.origin !== origin) { external.add(url.href); continue }
        const key = url.pathname + url.search
        if (url.hash && key === route && !ids.has(decodeURIComponent(url.hash.slice(1)))) error(current, "Broken local anchor " + url.hash)
        if (!targets.has(key)) targets.set(key, new Set())
        if (url.hash) targets.get(key).add(decodeURIComponent(url.hash.slice(1)))
      }
      if (width === 1440) {
        await page.addScriptTag({ path: axe })
        const a11y = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a","wcag2aa","wcag21a","wcag21aa"] } }))
        for (const v of a11y.violations) error(current, "Accessibility " + v.id + ": " + v.nodes.map(n => n.target.join(" ")).join(", "))
        writeFileSync(path.join(out, (route === "/" ? "home" : route.slice(1).replaceAll("/", "__")) + ".html"), await page.content())
        checked.set(route, ids)
      }
      results.push({ route, width, ids: info.ids, headings: info.headings, links: info.links, references: info.references, status: response.status(), overflow: info.scrollWidth > info.viewport + 1 })
    }
    if (width === 1440) {
      for (const route of hidden) {
        const res = await page.request.get(origin + route)
        if (res.status() !== 404) error(route, "Draft should return 404, got " + res.status())
      }
      // Resolve every unique same-origin link including cross-page fragment targets.
      for (const [target, fragments] of targets) {
        if (checked.has(target) && [...fragments].every(id => checked.get(target).has(id))) continue
        const res = await page.request.get(origin + target)
        if (!res.ok()) { error(target, "Broken internal link HTTP " + res.status()); continue }
        if (fragments.size) {
          await page.goto(origin + target)
          for (const id of fragments) if (!(await page.evaluate(id => !!document.getElementById(id), id))) error(target, "Missing fragment #" + id)
        }
      }
      for (const [route] of docs) {
        await page.goto(origin + route)
        const anchor = await page.locator("article.prose h2[id]").first().getAttribute("id").catch(() => null)
        if (anchor) {
          await page.goto(origin + route + "#" + encodeURIComponent(anchor))
          if (!(await page.evaluate(id => location.hash === "#" + encodeURIComponent(id) && !!document.getElementById(id), anchor))) error(route, "Fragment navigation failed: " + anchor)
        }
      }
    }
    await context.close()
  }
} finally {
  writeFileSync(path.join(out, "report.json"), JSON.stringify({ routes: [...routes], hidden, results, internalLinks: [...targets].map(([route, ids]) => ({ route, ids: [...ids] })), externalLinks: [...external].sort(), failures }, null, 2))
  await browser.close()
}
console.log("Site integrity:", JSON.stringify({ routes: routes.size, viewports: 3, pageChecks: results.length, internalLinks: targets.size, externalLinks: external.size, hidden: hidden.length, failures: failures.length }))
assert.deepEqual(failures, [], "Site integrity violations")
