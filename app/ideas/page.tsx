import ContentSearch from "@/components/contentSearch"
import { getIdeas, ideaEntry } from "@/lib/ideas"

export default function IdeasPage() {
  return (
    <main className="space-y-10 py-10">
      <header className="text-center">
        <h1 className="text-5xl font-bold">Ideas</h1>
        <p className="mt-4">Proposed program ideas. GSoC participation is not confirmed.</p>
      </header>
      <ContentSearch entries={getIdeas().map(ideaEntry)} label="ideas" />
    </main>
  )
}
