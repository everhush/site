import Link from "next/link"
import { projects } from "@/config"
import ProjectGrid from "./projectGrid"

export default function FeaturedProjects() {
  const featured = projects.filter(project => project.featured)
  if (featured.length === 0) return null
  return (
    <section className="pb-24">
      <h2 className="mb-12 text-3xl font-bold">Featured Projects</h2>
      <ProjectGrid projects={featured} />
      <Link href="/projects" className="link btn btn-ghost mt-8 inline-flex gap-2 underline-offset-2">
        All projects
      </Link>
    </section>
  )
}
