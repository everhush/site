import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync } from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const root = process.env.BROWSER_TEST_ROOT
assert.ok(root, "Set BROWSER_TEST_ROOT to a directory containing playwright and axe-core")
const require = createRequire(path.join(root, "package.json"))
const { chromium } = require("playwright")
const axe = require.resolve("axe-core/axe.min.js")
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3000"
const out = "test-results"
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ headless: true })
const reports = []
const failures = []

async function audit(page, name) {
  await page.addScriptTag({ path: axe })
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
  }))
  const violations = result.violations.map(v => ({
    id: v.id, impact: v.impact, help: v.help,
    nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })),
  }))
  reports.push({ name, violations })
  for (const violation of violations) failures.push(name + ": " + violation.id)
}

async function theme(page, label, id) {
  await page.locator('summary[aria-label^="Theme:"]').click()
  await page.getByRole("button", { name: label, exact: true }).click()
  await page.waitForFunction(value => document.documentElement.dataset.theme === value, id)
}

async function noOverflow(page, name) {
  const sizes = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }))
  assert.ok(sizes.content <= sizes.viewport + 1, name + " has horizontal overflow: " + JSON.stringify(sizes))
}

try {
  // Scroll-linked decoration: no elapsed-time animation, reversible, reduced-motion safe.
  const motionResults = []
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 700 }, reducedMotion: "no-preference" })
    const motion = await context.newPage()
    await motion.goto(origin)
    const accent = motion.locator(".orbit-accent")
    await accent.waitFor()
    await motion.evaluate(() => document.fonts.ready)
    const transform = () => accent.evaluate(el => getComputedStyle(el).transform)
    const settle = () => motion.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    await settle()
    assert.ok(await motion.evaluate(() => CSS.supports("animation-timeline", "scroll()")), "Chromium should support scroll timelines")
    const start = await transform()
    await motion.waitForTimeout(1800)
    assert.equal(await transform(), start, "No time-driven animation on initial load")
    await motion.evaluate(() => window.scrollTo(0, 120))
    await motion.waitForFunction(initial => getComputedStyle(document.querySelector(".orbit-accent")).transform !== initial, start)
    const scrolled = await transform()
    await motion.waitForTimeout(300)
    assert.equal(await transform(), scrolled, "Motion must stop when scrolling stops")
    await motion.evaluate(() => window.scrollTo(0, 0))
    await motion.waitForFunction(initial => getComputedStyle(document.querySelector(".orbit-accent")).transform === initial, start)
    await motion.emulateMedia({ reducedMotion: "reduce" })
    await settle()
    const reduced = await transform()
    await motion.evaluate(() => window.scrollTo(0, 120))
    await settle()
    assert.equal(await transform(), reduced, "Reduced motion must disable scroll animation")
    motionResults.push({ width, start, scrolled, reduced, passed: true })
    await context.close()
  }
  writeFileSync(out + "/scroll-motion.json", JSON.stringify(motionResults, null, 2))
  console.log("Scroll-linked SVG animation verified: idle, scroll, pause, reverse and reduced motion")

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })
  const page = await desktop.newPage()
  page.on("pageerror", error => failures.push("Desktop page error: " + error.message))
  await page.route("**/api/discord-count", route => route.fulfill({ json: { memberCount: 177 } }))
  await page.goto(origin)
  await page.locator("#organization-name").waitFor()
  await page.waitForFunction(() => document.documentElement.dataset.theme === "dracula")
  const brand = await page.locator("#organization-name").boundingBox()
  const logoImage = page.locator(".logo-stage img")
  await logoImage.waitFor()
  assert.ok(await logoImage.evaluate(img => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0), "Approved logo renders")
  const logo = await page.locator(".logo-stage").boundingBox()
  assert.ok(brand && logo && brand.y >= logo.y + logo.height - 1, "Name should be below logo")
  const socialLinks = page.locator('[aria-label="Community links"] a')
  const countedDiscord = socialLinks.filter({ hasText: /^Discord\s*\(177\)$/ })
  await countedDiscord.waitFor()
  assert.equal(await countedDiscord.getAttribute("aria-label"), "Discord (177 members)")
  const github = await socialLinks.getByText("GitHub", { exact: true }).boundingBox()
  const discord = await countedDiscord.boundingBox()
  const hero = await page.locator(".hero-panel").boundingBox()
  assert.ok(github && discord && hero, "Both community links render")
  assert.ok(discord.x >= github.x + github.width && Math.abs(discord.y - github.y) < 2, "Discord should be beside GitHub")
  assert.ok(Math.abs(discord.width - github.width) <= 1, "Community buttons should have equal widths")
  const boxes = await Promise.all((await socialLinks.all()).map(link => link.boundingBox()))
  const left = Math.min(...boxes.map(box => box.x))
  const right = Math.max(...boxes.map(box => box.x + box.width))
  assert.ok(Math.abs((left + right) / 2 - hero.x - hero.width / 2) < 8, "Social links should be centered as a group")
  await noOverflow(page, "Desktop")
  await page.screenshot({ path: out + "/desktop-dracula.png", fullPage: true, animations: "disabled" })
  await audit(page, "home-dracula")
  for (const [label, id] of [["Dim", "dim"], ["Night", "night"], ["Cupcake", "cupcake"], ["Light", "light"]]) {
    await theme(page, label, id)
    await noOverflow(page, "Theme " + id)
    await audit(page, "home-" + id)
  }
  await page.reload()
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light")
  await page.screenshot({ path: out + "/desktop-light.png", fullPage: true, animations: "disabled" })
  await theme(page, "Dracula", "dracula")
  for (const route of ["/projects", "/posts", "/ideas"]) {
    const response = await page.goto(origin + route)
    assert.equal(response.status(), 200, route)
    await noOverflow(page, route)
    await audit(page, route)
  }
  await page.goto(origin + "/ideas")
  // Derive expected public cards from the committed Markdown, not temporary sample titles.
  // Check draft exclusion on both the list and direct production routes.
  const ideasRoot = "content/ideas"
  function ideaFiles(dir) {
    if (!existsSync(dir)) return []
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
      const file = path.join(dir, entry.name)
      if (entry.isDirectory()) return ideaFiles(file)
      if (entry.name !== "page.md") return []
      const segments = path.relative(ideasRoot, path.dirname(file)).split(path.sep)
      const { data } = matter(readFileSync(file, "utf8"))
      if (segments.length !== 3 || !/^[a-z0-9][a-z0-9-]*$/.test(segments[0]) ||
          !/^\d{4}$/.test(segments[1]) || !/^[a-z0-9][a-z0-9-]*$/.test(segments[2]) ||
          typeof data.title !== "string" || !data.title) return []
      return [{ segments, title: data.title, draft: data.draft === true,
        href: "/ideas/" + segments.map(encodeURIComponent).join("/") }]
    })
  }
  const ideas = ideaFiles(ideasRoot)
  const published = ideas.filter(idea => !idea.draft)
  const drafts = ideas.filter(idea => idea.draft)
  const search = page.getByRole("searchbox", { name: "Search ideas" })
  const card = idea => page.locator("main").locator('a[href="' + idea.href + '"]')
  for (const idea of published) assert.equal(await card(idea).count(), 1, "Missing/duplicate public idea " + idea.href)
  for (const draft of drafts) {
    assert.equal(await card(draft).count(), 0, "Draft listed publicly: " + draft.href)
    const response = await page.request.get(origin + draft.href)
    assert.equal(response.status(), 404, "Draft route must not be publicly accessible: " + draft.href)
  }
  if (published.length) {
    const yearPath = "/ideas/" + published[0].segments.slice(0, 2).join("/")
    const yearResponse = await page.goto(origin + yearPath)
    assert.equal(yearResponse.status(), 200, yearPath)
    await noOverflow(page, yearPath)
    await audit(page, yearPath)
    await page.goto(origin + "/ideas")
    const program = page.locator("main details[data-content-group]").first()
    const year = program.locator("details[data-content-group]").first()
    await program.waitFor()
    assert.equal(await program.evaluate(el => el.open), true)
    assert.equal(await year.evaluate(el => el.open), true)
    await year.locator(":scope > summary").click()
    assert.equal(await year.evaluate(el => el.open), false)
    await year.locator(":scope > summary").press("Enter")
    assert.equal(await year.evaluate(el => el.open), true)
    // Search the title of a real public entry, even when all former samples are replaced.
    const target = published[0]
    await search.fill(target.title)
    await card(target).waitFor({ state: "attached" })
    const filteredProgram = page.locator('details[data-content-group="' + target.segments[0] + '"]')
    const filteredYear = page.locator('details[data-content-group="' + target.segments.slice(0, 2).join("/") + '"]')
    if (!(await filteredProgram.evaluate(el => el.open))) await filteredProgram.locator(":scope > summary").click()
    if (!(await filteredYear.evaluate(el => el.open))) await filteredYear.locator(":scope > summary").click()
    await card(target).waitFor({ state: "visible" })
    await search.fill("zz-no-matching-idea-9ef3d872")
    await page.getByText("No matching ideas.", { exact: true }).waitFor()
    for (const idea of published) assert.equal(await card(idea).count(), 0, "Search did not filter " + idea.href)
    await search.fill("")
    await card(target).waitFor({ state: "attached" })
    for (const idea of published) assert.equal(await card(idea).count(), 1, "Clearing search did not restore " + idea.href)
  } else {
    await page.getByText("No ideas published yet.", { exact: true }).waitFor()
  }
  await page.screenshot({ path: out + "/ideas-hierarchy.png", fullPage: true, animations: "disabled" })
  console.log("Idea listing, draft privacy, nested disclosures, keyboard and search passed")
  await desktop.close()

  for (const width of [390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" })
    const mobile = await context.newPage()
    mobile.on("pageerror", error => failures.push("Mobile page error: " + error.message))
    await mobile.goto(origin)
    await mobile.waitForFunction(() => document.documentElement.dataset.theme === "dracula")
    await noOverflow(mobile, "Mobile " + width)
    await mobile.screenshot({ path: out + "/mobile-" + width + ".png", fullPage: true, animations: "disabled" })
    const menu = mobile.getByLabel("Open navigation")
    await menu.click()
    assert.ok(await mobile.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Ideas", exact: true }).isVisible())
    await noOverflow(mobile, "Mobile open menu " + width)
    if (width === 390) await mobile.screenshot({ path: out + "/mobile-menu.png", animations: "disabled" })
    await menu.press("Escape")
    assert.equal(await menu.locator("..").getAttribute("open"), null)
    await theme(mobile, "Cupcake", "cupcake")
    await mobile.reload()
    await mobile.waitForFunction(() => document.documentElement.dataset.theme === "cupcake")
    await noOverflow(mobile, "Mobile Cupcake " + width)
    await audit(mobile, "mobile-" + width + "-cupcake")
    // Blog illustrations should remain readable without widening the page.
    for (const [slug, expected] of [
      ["managing-pull-request-surges", 1],
      ["composition-over-inheritance", 2],
      ["only-design-principle", 2],
      ["goose-rust-and-the-cost-of-memory-safety", 2],
    ]) {
      const { data } = matter(readFileSync(path.join("content/posts", slug, "page.md"), "utf8"))
      const response = await mobile.goto(origin + "/posts/" + slug)
      if (data.draft === true) {
        assert.equal(response.status(), 404, "Draft post must not be publicly accessible: " + slug)
        continue
      }
      assert.equal(response.status(), 200, slug)
      const diagrams = mobile.locator("article .mermaid-diagram")
      assert.equal(await diagrams.count(), expected, slug + " diagrams")
      if (slug === "only-design-principle") {
        assert.equal(await mobile.getByRole("img", { name: /Clean Architecture concentric layers/ }).count(), 1, "Clean Architecture illustration is present")
      }
      await mobile.waitForFunction(count => document.querySelectorAll('article [data-mermaid-state="ready"]').length === count, expected)
      await noOverflow(mobile, slug + " mobile " + width)
      const sizes = await diagrams.locator("svg").evaluateAll(images => images.map(svg => ({
        natural: svg.viewBox.baseVal.width,
        actual: svg.getBoundingClientRect().width,
      })))
      for (const size of sizes) assert.ok(size.natural > 0 && size.actual / size.natural >= 0.79, slug + " diagram labels should not be shrunk excessively")
    }
    await context.close()
  }
} finally {
  writeFileSync(out + "/accessibility.json", JSON.stringify({ reports, failures }, null, 2))
  await browser.close()
}
assert.deepEqual(failures, [], "Browser and accessibility violations")
console.log("Desktop/mobile layout, theme persistence, navigation, reduced-motion screenshots and accessibility checks passed")
