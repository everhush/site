import BackLink from "@/components/backLink"
import { notFound } from "next/navigation"
import ContentArticle from "@/components/contentArticle"
import ContentSearch from "@/components/contentSearch"
import { getIdeas, ideaEntry, programName } from "@/lib/ideas"

export const dynamicParams = false
export function generateStaticParams() {
  const paths = new Map<string, string[]>()
  for (const idea of getIdeas()) for (let n = 1; n <= idea.segments.length; n++) {
    const slug = idea.segments.slice(0, n)
    paths.set(slug.join("/"), slug)
  }
  return Array.from(paths.values(), slug => ({ slug }))
}
export default async function IdeaPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const [program, year, name] = slug
  const ideas = getIdeas().filter(idea => idea.program === program && (!year || idea.year === year))
  if (slug.length > 3 || !ideas.length) notFound()
  if (name) {
    const idea = ideas.find(item => item.slug === name)
    if (!idea) notFound()
    return <ContentArticle title={idea.title} description={idea.description} placeholder={idea.placeholder} content={idea.content} backHref={"/ideas/" + program + "/" + year} backLabel={programName(program) + " " + year} />
  }
  return (
    <main className="space-y-8 py-10">
      <BackLink href="/ideas">All ideas</BackLink>
      <h1 className="text-4xl font-bold">{programName(program)} {year}</h1>
      {program === "gsoc" && <p>Preparing to apply as a mentoring organization. Participation is not confirmed.</p>}
      <ContentSearch entries={ideas.map(ideaEntry)} prefix={slug} label="ideas" />
    </main>
  )
}
