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
assert.ok(home.includes('href="/ai-policy"'), "AI policy is discoverable from the homepage")
const aiPolicy = await (await get("/ai-policy")).text()
assert.ok(aiPolicy.includes("AI usage policy") && aiPolicy.includes("Contributor responsibility") && aiPolicy.includes("Privacy, security and licensing"), "Full AI policy is rendered")
const organizationUrl = config.match(/export const organizationUrl = "([^"]+)"/)?.[1]
const sourceUrl = config.match(/export const sourceUrl = "([^"]+)"/)?.[1]
assert.ok(organizationUrl && sourceUrl, "Organization and source URLs must be configured")
assert.ok(home.includes(`href="${organizationUrl}"`), "Homepage GitHub organization link")
const discordUrl = config.match(/id: "discord", label: "Discord", href: "([^"]+)"/)?.[1]
assert.ok(discordUrl, "Discord invite configured")
assert.ok(home.includes(`href="${discordUrl}"`), "Homepage Discord community link")
const discordInviteCode = new URL(discordUrl).pathname.split("/").filter(Boolean).pop()
assert.ok(discordInviteCode, "Discord invite code configured")
try {
  const duplicated = execFileSync("git", ["grep", "-inF", discordInviteCode, "--", "app", "components", "lib", "public", "package.json", "package-lock.json"], { encoding: "utf8" })
  assert.fail("Discord invite repeated outside config.tsx:\n" + duplicated)
} catch (error) {
  if (error.status !== 1) throw error
}
const countResponse = await get("/api/discord-count")
const { memberCount } = await countResponse.json()
assert.ok(memberCount === null || (Number.isSafeInteger(memberCount) && memberCount >= 0), "Discord count API returns a valid count or null")
assert.match(countResponse.headers.get("cache-control") ?? "", memberCount === null ? /no-store/ : /max-age=300/, "Discord count API cache policy")
const projectsPage = await (await get("/projects")).text()
assert.ok(projectsPage.includes(`href="${sourceUrl}"`), "Projects website source link")
const projectSources = Array.from(config.matchAll(/^\s+source: "(https:\/\/github\.com\/(?:everhush|AOSSIE-Org)\/[^"]+)",$/gm), match => match[1])
assert.ok(projectSources.length > 0, "Public project catalog must not be empty")
assert.equal(new Set(projectSources).size, projectSources.length, "Project links must be distinct")
for (const source of projectSources) assert.ok(projectsPage.includes(`href="${source}"`), "Missing project GitHub link: " + source)
assert.ok(!projectsPage.includes(">Placeholder<"), "Project placeholders must not appear")
const featuredSources = Array.from(config.matchAll(/title: "[^"]+",\s+featured: true,[\s\S]*?source: "(https:\/\/github\.com\/[^"]+)"/g), match => match[1])
assert.deepEqual(featuredSources, projectSources.slice(0, 6), "Homepage shows exactly the first six projects")
assert.deepEqual(projectSources.slice(0, 7), ["https://github.com/everhush/Ogh", "https://github.com/AOSSIE-Org/Rein", "https://github.com/everhush/nixship", "https://github.com/everhush/nixship-android", "https://github.com/everhush/harbur", "https://github.com/everhush/WebIDE", "https://github.com/everhush/kitsy"], "Completed projects first")
assert.ok(featuredSources.includes("https://github.com/everhush/WebIDE"), "WebIDE must be featured")
assert.ok(featuredSources.includes("https://github.com/everhush/Ogh"), "Ogh must be featured")
assert.ok(featuredSources.includes("https://github.com/AOSSIE-Org/Rein"), "Rein must be featured")
assert.ok(home.includes(">Conceived Projects<"), "Conceived projects section is visible")
for (const source of featuredSources) assert.ok(home.includes(`href="${source}"`), "Featured project missing: " + source)
for (const [page, sources] of [[home, featuredSources], [projectsPage, projectSources]]) assert.deepEqual(sources.map(source => page.indexOf(`href="${source}"`)), sources.map(source => page.indexOf(`href="${source}"`)).sort((a,b)=>a-b), "Project order matches catalog")
for (const page of [home, projectsPage]) {
  assert.ok(page.includes('href="https://harbur.vercel.app/repo/rb/harbur"'), "Harbur deployed instance link")
  assert.ok(page.includes('href="https://webide.everhush.org"'), "WebIDE deployed instance link")
  assert.ok(!page.includes("Visit ↗"), "Project Visit links must not use diagonal arrows")
}
for (const source of projectSources.filter(source => !featuredSources.includes(source))) assert.ok(!home.includes(`href="${source}"`), "Nonfeatured project appears on homepage: " + source)
assert.equal(home.includes(">Recent posts<"), pages("content/posts").length > 0, "Recent posts visibility")
assert.ok(home.includes("Color theme"))
assert.ok(home.includes('data-theme="coffee"') && home.includes(">Coffee<"), "Coffee theme option is rendered")
const cssLinks = [...new Set(Array.from(home.matchAll(/href="([^"]+\.css(?:\?[^"]*)?)"/g), m => m[1]))]
assert.ok(cssLinks.length > 0, "Production CSS is linked")
const themeCss = (await Promise.all(cssLinks.map(async url => (await get(url)).text()))).join("\n")
assert.match(themeCss, /\[data-theme\s*=\s*["\']?coffee["\']?\]/, "Coffee theme is compiled into production CSS")
assert.ok(!home.includes("Source code (AGPL)"))
for (const route of ["/projects", "/posts", "/ideas", "/logo.svg"]) await get(route)
const ideaRoutes = new Set()
for (const file of pages("content/ideas")) {
  const parts = path.relative("content/ideas", path.dirname(file)).split(path.sep)
  if (parts.length !== 3) continue
  for (let n = 1; n <= parts.length; n++) ideaRoutes.add("/ideas/" + parts.slice(0, n).join("/"))
}
assert.ok(ideaRoutes.size > 0, "Public ideas must not be empty")
assert.ok(home.includes(">Ideas<"), "Homepage ideas section is visible")
const ideasPage = await (await get("/ideas")).text()
for (const html of [home, ideasPage]) {
  assert.match(html, /<span class="badge badge-outline content-badge">GSoC<\/span>/, "Short program tag")
  assert.match(html, /<span class="badge badge-outline content-badge">2027<\/span>/, "Separate year tag")
  assert.doesNotMatch(html, /<span class="[^"]*badge[^"]*">Google Summer of Code \(GSoC\) 2027<\/span>/, "No long combined program badge")
}
assert.match(themeCss, /\.content-badge\s*\{/, "Responsive badge styling is compiled")
for (const route of ideaRoutes) {
  const html = await (await get(route)).text()
  const gsoc = route === "/ideas/gsoc" || route.startsWith("/ideas/gsoc/")
  assert.equal((html.match(/id="program-guidance"/g) ?? []).length, gsoc ? 1 : 0, "Shared guidance appears once on GSoC routes only: " + route)
  if (gsoc) {
    const guidance = html.match(/<section aria-labelledby="program-guidance"[^>]*>[\s\S]*?<\/section>/)?.[0]
    assert.ok(guidance, "Shared guidance: " + route)
    assert.ok(guidance.includes(`href="${discordUrl}"`) && guidance.includes('href="https://discord.com/channels/1576086775686893618/1576086775686893620"'), "Discord invite and rules: " + route)
    assert.ok(guidance.includes("before contacting mentors, starting a prototype or preparing a proposal"), "Rules notice: " + route)
    assert.ok(guidance.includes('href="/ai-policy"') && guidance.includes('href="https://discord.com/channels/1576086775686893618/1577000795696799784"'), "AI policy and submission guidance: " + route)
    assert.match(guidance, /<li><strong>Pre-evaluation:<\/strong> Refer to the pinned evaluation post[^<]*<\/li><\/ul>/, "Pre-evaluation is the final item: " + route)
  }
  if (route.split("/").length === 5) {
    assert.ok(home.includes(`href="${route}"`), "Homepage idea missing: " + route)
    assert.ok(ideasPage.includes(`href="${route}"`), "Ideas index missing: " + route)
    if (gsoc) {
      const article = html.match(/<article[^>]*>[\s\S]*?<\/article>/)?.[0]
      assert.ok(article, "Idea article: " + route)
      assert.doesNotMatch(article, /href="https?:\/\/(?:discord\.com|discord\.gg)\//, "No duplicate Discord links: " + route)
      assert.doesNotMatch(article, /Prototype submission destination:|Important: Read every message/, "No duplicate common instructions: " + route)
    }
  }
}
const postRoutes = new Set()
for (const file of pages("content/posts")) {
  const parts = path.relative("content/posts", path.dirname(file)).split(path.sep)
  for (let n = 1; n <= parts.length; n++) postRoutes.add("/posts/" + parts.slice(0,n).map(encodeURIComponent).join("/"))
}
for (const route of postRoutes) await get(route)
await get("/ideas/gsoc/2027/nonexistent-idea", 404)
await get("/ideas/gsoc/2027/collaboration-workspace", 404)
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
const rssBody = await rss.text()
assert.ok(rssBody.includes("<rss"))
const bundledOrigin = JSON.parse(readFileSync("lib/generated/content.json", "utf8")).siteUrl
const configuredOrigin = new URL(process.env.SITE_URL || bundledOrigin || "http://localhost:3000").origin
assert.ok(rssBody.includes(`<link>${configuredOrigin}/posts</link>`), "RSS uses the configured site origin")
const sitemap = await (await get("/sitemap.xml")).text()
const robots = await (await get("/robots.txt")).text()
assert.match(robots, /Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/)
for (const route of ["/", "/projects", "/posts", "/ideas", "/ai-policy", ...ideaRoutes, ...postRoutes]) {
  assert.ok(sitemap.includes(route + "</loc>"), "Sitemap route missing " + route)
}
assert.ok(!sitemap.includes("organization-devops"), "Draft DevOps ideas must not be indexed")
for (const slug of ["organization-devops", "organization-devops-github", "organization-devops-integrations", "organization-devops-pr-review"]) await get("/ideas/gsoc/2027/" + slug, 404)
assert.ok(!sitemap.includes("/~offline"), "Offline route must not be indexed")
const program = await (await get("/ideas/gsoc/2027")).text()
assert.ok(program.includes('href="/ai-policy"'), "GSoC portal links the public AI usage policy")
assert.ok(program.includes("1576086775686893620") && !program.includes("exactly 12-slide") && !program.includes("one-page résumé"), "Proposal guidance must refer to the rules instead of duplicating them")
assert.ok(program.includes('href="https://discord.com/channels/1576086775686893618/1577000795696799784"'), "Program guidance links submission instructions")
assert.ok(!program.includes("<strong>Assessment:</strong>") && !program.includes("<strong>Outreach:</strong>"), "Shared guidance omits separate assessment and outreach sections")
await get("/ideas/gsoc/2027/organization-quality-assurance-and-video", 404)
assert.ok(!sitemap.includes("organization-quality-assurance-and-video"), "Withdrawn idea must not be indexed")
console.log("Production route and metadata smoke checks passed")

const docMetadata = matter(readFileSync("content/ideas/gsoc/2027/doc/page.md", "utf8")).data
assert.ok(docMetadata.tags.includes("Research"), "DOC retains its Research tag")
if (!docMetadata.draft) {
  const docIdea = await (await get("/ideas/gsoc/2027/doc")).text()
  for (const html of [home, ideasPage, program, docIdea]) {
    assert.match(html, /<span class="badge badge-outline content-badge">Research<\/span>/, "DOC research tag is rendered")
  }
}
const mentorRows = new Map([
  ["agent-platform", ["| Rohith | Pinjinx |", "| Rituraj | Rituraj |"]],
  ["cloud-ogh", ["| Rohith | Pinjinx |"]],
  ["harbur", ["| Anand | sinchan |", "| Rituraj | Rituraj |"]],
  ["nixship", ["| Anand | sinchan |"]],
  ["ogh", ["| Anand | sinchan |", "| Rituraj | Rituraj |"]],
  ["vm-interface", ["| Rohith | Pinjinx |", "| Rituraj | Rituraj |"]],
])
const ideaDir = "content/ideas/gsoc/2027"
for (const entry of readdirSync(ideaDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  const file = path.join(ideaDir, entry.name, "page.md")
  if (!existsSync(file)) continue
  const { data, content: source } = matter(readFileSync(file, "utf8"))
  assert.doesNotMatch(source, /https?:\/\/(?:discord\.com|discord\.gg)\//, "No Discord links in idea Markdown: " + entry.name)
  assert.ok(!source.includes("## Pre-evaluation") && !source.includes("Prototype submission destination:"), "No duplicated guidance in idea Markdown: " + entry.name)
  assert.equal(source.split("\n").filter(line => line === "## Willing to work with the following tech stack").length, 1, "Tech-stack heading: " + entry.name)
  assert.ok(!source.includes("## Willing to learn the following tech stack"), "Old tech-stack heading: " + entry.name)
  const mentorSection = source.split("## Mentors")[1]?.split("\n## ")[0] ?? ""
  assert.deepEqual(mentorSection.split("\n").filter(line => line.startsWith("|")), [
    "| Name | Discord |",
    "| --- | --- |",
    ...(mentorRows.get(entry.name) ?? ["| TODO | TODO |"]),
  ], "Mentor table: " + entry.name)
  assert.ok(mentorRows.has(entry.name) || data.draft === true, "Ideas without mentors must be drafts: " + entry.name)
  if (data.draft) {
    const route = "/ideas/gsoc/2027/" + entry.name
    await get(route, 404)
    for (const html of [home, ideasPage, program]) {
      assert.ok(!html.includes(`href="${route}"`), "Draft idea must not be listed: " + route)
    }
    assert.ok(!sitemap.includes(route + "</loc>"), "Draft idea must not be indexed: " + route)
  }
}
const agentIdea = await (await get("/ideas/gsoc/2027/agent-platform")).text()
assert.ok(agentIdea.includes('href="https://github.com/everhush/AgentPlatform/blob/main/docs/spec.md"'), "Agent idea links to repository-local spec")
assert.ok(agentIdea.includes("Technical specification"), "Dedicated specification section")
assert.ok(!agentIdea.includes("imxade/idea-proposals/blob/master/ideas/chatbot.md"), "No stale external specification link")
assert.ok(!agentIdea.includes('data-mermaid-state='), "Architecture diagram belongs in specification, not idea page")
