import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          data-genmb-img={project.title}
          src={project.cover}
          alt={`${project.title} project cover`}
          width="1200"
          height="900"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          onError={(event) => { event.currentTarget.style.display = 'none' }}
        />
        <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent}`} />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.summary}</p>
        <Link to={`/projects/${project.id}`} className="mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-primary transition hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          View case study <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}
