import Link from "next/link"
import { notFound } from "next/navigation"
import MDXContent from "@/components/mdx-content"
import IdeaGrid from "@/components/ideaGrid"
import { getIdeas, programName } from "@/lib/ideas"

export const dynamicParams = false

export function generateStaticParams() {
  const paths = new Map<string, string[]>()
  for (const idea of getIdeas()) {
    for (const slug of [[idea.program], [idea.program, idea.year], [idea.program, idea.year, idea.slug]]) {
      paths.set(slug.join("/"), slug)
    }
  }
  return Array.from(paths.values(), slug => ({ slug }))
}

export default async function IdeaPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const [program, year, name] = slug
  const ideas = getIdeas().filter(idea => idea.program === program && (!year || idea.year === year))
  if (slug.length > 3 || ideas.length === 0) notFound()
  if (name) {
    const idea = ideas.find(item => item.slug === name)
    if (!idea) notFound()
    return (
      <main className="space-y-6 py-10">
        <Link href={"/ideas/" + program + "/" + year} className="link">← {programName(program)} {year}</Link>
        <h1 className="text-4xl font-bold">{idea.title}</h1>
        {idea.placeholder && <p className="badge badge-outline">Placeholder — not a finalized proposal</p>}
        <p>{idea.description}</p>
        <article className="prose max-w-none"><MDXContent source={idea.content} /></article>
      </main>
    )
  }
  return (
    <main className="space-y-8 py-10">
      <Link href="/ideas" className="link">← All ideas</Link>
      <h1 className="text-4xl font-bold">{programName(program)} {year}</h1>
      {program === "gsoc" && <p>Preparing to apply as a mentoring organization. Participation is not confirmed.</p>}
      {year ? <IdeaGrid ideas={ideas} /> : Array.from(new Set(ideas.map(idea => idea.year))).map(value => (
        <section key={value} className="space-y-4">
          <h2 className="text-2xl font-bold"><Link href={"/ideas/" + program + "/" + value}>{value}</Link></h2>
          <IdeaGrid ideas={ideas.filter(idea => idea.year === value)} />
        </section>
      ))}
    </main>
  )
}
