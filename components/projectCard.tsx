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
        {(project.href || project.source) && <div className="card-actions mt-auto w-full items-center pt-2">
          {project.source && <a href={project.source} className="btn btn-outline btn-sm">Source <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path fillRule="evenodd" clipRule="evenodd" d="M6 5C6 4.44772 6.44772 4 7 4C7.55228 4 8 4.44772 8 5C8 5.55228 7.55228 6 7 6C6.44772 6 6 5.55228 6 5ZM8 7.82929C9.16519 7.41746 10 6.30622 10 5C10 3.34315 8.65685 2 7 2C5.34315 2 4 3.34315 4 5C4 6.30622 4.83481 7.41746 6 7.82929V16.1707C4.83481 16.5825 4 17.6938 4 19C4 20.6569 5.34315 22 7 22C8.65685 22 10 20.6569 10 19C10 17.7334 9.21506 16.6501 8.10508 16.2101C8.45179 14.9365 9.61653 14 11 14H13C16.3137 14 19 11.3137 19 8V7.82929C20.1652 7.41746 21 6.30622 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 6.30622 15.8348 7.41746 17 7.82929V8C17 10.2091 15.2091 12 13 12H11C9.87439 12 8.83566 12.3719 8 12.9996V7.82929ZM18 6C18.5523 6 19 5.55228 19 5C19 4.44772 18.5523 4 18 4C17.4477 4 17 4.44772 17 5C17 5.55228 17.4477 6 18 6ZM6 19C6 18.4477 6.44772 18 7 18C7.55228 18 8 18.4477 8 19C8 19.5523 7.55228 20 7 20C6.44772 20 6 19.5523 6 19Z" fill="currentColor" /></svg></a>}
          {project.href && <a href={project.href} className="btn btn-ghost btn-sm ml-auto">Visit <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M14 12C14 14.7614 11.7614 17 9 17H7C4.23858 17 2 14.7614 2 12C2 9.23858 4.23858 7 7 7H7.5M10 12C10 9.23858 12.2386 7 15 7H17C19.7614 7 22 9.23858 22 12C22 14.7614 19.7614 17 17 17H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></a>}
        </div>}
      </div>
    </article>
  )
}
