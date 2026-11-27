import type { ProjectType } from "@/config"
import ProjectCard from "./projectCard"

export default function ProjectGrid({ projects }: { projects: ProjectType[] }) {
  if (projects.length === 0) return <p className="text-center">No projects published yet.</p>
  return (
    <div className="grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 md:mx-auto md:px-0 lg:grid-cols-3">
      {projects.map(project => <ProjectCard key={project.title} project={project} />)}
    </div>
  )
}
