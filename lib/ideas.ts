import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const root = path.join(process.cwd(), "content", "ideas")
const validSegment = (value: string) => /^[a-z0-9][a-z0-9-]*$/.test(value)

export type Idea = {
  program: string
  year: string
  slug: string
  title: string
  description: string
  placeholder: boolean
  content: string
}

function directories(directory: string) {
  if (!fs.existsSync(directory)) return []
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && validSegment(entry.name))
    .map(entry => entry.name)
    .sort()
}

export function programName(program: string) {
  return program === "gsoc" ? "Google Summer of Code" : program
}

export function ideaHref(idea: Idea) {
  return "/ideas/" + [idea.program, idea.year, idea.slug].join("/")
}

export function getIdeas(): Idea[] {
  const ideas: Idea[] = []
  for (const program of directories(root)) {
    for (const year of directories(path.join(root, program))) {
      if (!/^\d{4}$/.test(year)) continue
      const group = path.join(root, program, year)
      for (const slug of directories(group)) {
        const file = path.join(group, slug, "page.md")
        if (!fs.existsSync(file)) continue
        const { data, content } = matter(fs.readFileSync(file, "utf8"))
        if (data.draft || typeof data.title !== "string") continue
        ideas.push({
          program, year, slug, title: data.title,
          description: typeof data.description === "string" ? data.description : "",
          placeholder: data.placeholder === true,
          content,
        })
      }
    }
  }
  return ideas.sort((a, b) => b.year.localeCompare(a.year) || a.program.localeCompare(b.program) || a.title.localeCompare(b.title))
}
