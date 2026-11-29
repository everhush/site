import type { ProjectType } from "@/config"

export default function ProjectCard({ project }: { project: ProjectType }) {
  return (
    <article className="card site-card h-full">
      <div className="card-body gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="card-title text-lg">{project.title}</h3>
          {project.placeholder && <span className="badge badge-outline badge-sm opacity-80">Placeholder</span>}
        </div>
        <p className="leading-relaxed text-base-content/80">{project.description}</p>
        {project.techstack.length > 0 && <div className="flex flex-wrap gap-2">
          {project.techstack.map(tech => <span key={tech} className="badge badge-soft badge-sm">{tech}</span>)}
        </div>}
        {(project.href || project.source) && <div className="card-actions mt-2">
          {project.href && <a href={project.href} className="btn btn-ghost btn-sm">Visit ↗</a>}
          {project.source && <a href={project.source} className="btn btn-outline btn-sm">Source <span aria-hidden="true">↗</span></a>}
        </div>}
      </div>
    </article>
  )
}
