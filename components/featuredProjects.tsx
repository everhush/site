import Link from "next/link"
import { projects } from "@/config"
import ProjectGrid from "./projectGrid"

export default function FeaturedProjects() {
  const featured = projects.filter(project => project.featured)
  if (featured.length === 0) return null
  return (
    <section className="mb-16 md:mb-20">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Conceived Projects</h2>
        <Link href="/projects" className="btn btn-ghost btn-sm rounded-xl">All projects <span aria-hidden="true">→</span></Link>
      </div>
      <ProjectGrid projects={featured} />
    </section>
  )
}
