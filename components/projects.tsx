import { projects, sourceUrl } from "@/config"
import ProjectGrid from "./projectGrid"

export default function Projects() {
  return (
    <section className="py-10">
      <div className="mb-8 grid gap-3 px-4 container mx-auto text-center">
        <h1 className="from-primary bg-gradient-to-r to-gray-400 bg-clip-text pb-[2px] leading-tight font-bold text-transparent text-5xl">Projects</h1>
      </div>
      <ProjectGrid projects={projects} />
      <p className="mt-8 text-sm"><a href={sourceUrl} className="link">Website source</a></p>
    </section>
  )
}
