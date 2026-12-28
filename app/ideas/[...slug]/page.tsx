import ProgramGuidance from "@/components/programGuidance"
import BackLink from "@/components/backLink"
import { notFound } from "next/navigation"
import ContentArticle from "@/components/contentArticle"
import ContentSearch from "@/components/contentSearch"
import { getIdeas, ideaEntry, programName } from "@/lib/ideas"

// Resolve published bundled content on demand instead of relying on a provider-specific prerender cache.
export const dynamic = "force-dynamic"

export default async function IdeaPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const [program, year, name] = slug
  const ideas = getIdeas().filter(idea => idea.program === program && (!year || idea.year === year))
  if (slug.length > 3 || !ideas.length) notFound()
  if (name) {
    const idea = ideas.find(item => item.slug === name)
    if (!idea) notFound()
    return <ContentArticle title={idea.title} placeholder={idea.placeholder} tags={idea.tags} content={idea.content} backHref={"/ideas/" + program + "/" + year} backLabel={programName(program) + " " + year} guidance={program === "gsoc" ? <ProgramGuidance /> : undefined} />
  }
  return (
    <main className="space-y-8 py-10">
      <BackLink href="/ideas">All ideas</BackLink>
      <h1 className="text-4xl font-bold">{programName(program)} {year}</h1>
      {program === "gsoc" && year === "2027" && (
        <p className="text-sm text-base-content/80">Our participation in GSoC 2027 is subject to Google&apos;s acceptance.</p>
      )}
      {program === "gsoc" && <ProgramGuidance />}
      <ContentSearch entries={ideas.map(ideaEntry)} prefix={slug} label="ideas" />
    </main>
  )
}
