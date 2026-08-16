import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { setPageMeta } from '../lib/utils'

export default function ProjectDetailPage() {
  const { projectId } = useParams()
  const project = projects.find((entry) => entry.id === projectId)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    if (project) {
      setPageMeta(`${project.title} Case Study | Alex Morgan`, `${project.summary} A case study by Alex Morgan.`)
    } else {
      setPageMeta('Project Not Found | Alex Morgan', 'The requested Alex Morgan portfolio project could not be found.')
    }
  }, [project])

  useEffect(() => {
    setActiveImage(0)
  }, [projectId])

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground"><ExternalLink size={24} /></div>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Project not found</h1>
        <p className="mt-3 text-muted-foreground">This case study may have moved, but the rest of the portfolio is right here.</p>
        <Link to="/" className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]"><ArrowLeft size={17} /> Back to work</Link>
      </main>
    )
  }

  const nextImage = () => setActiveImage((current) => (current + 1) % project.images.length)
  const previousImage = () => setActiveImage((current) => (current - 1 + project.images.length) % project.images.length)

  return (
    <main>
      <section className="px-5 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><ArrowLeft size={17} /> Back to selected work</Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{project.category} · {project.year}</p>
              <h1 className="mt-3 text-5xl font-semibold tracking-[-0.045em] sm:text-6xl">{project.title}</h1>
              <p className="mt-5 text-xl leading-8 text-muted-foreground">{project.summary}</p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <p className="text-sm font-semibold text-primary">Outcome</p>
              <p className="mt-3 text-xl font-semibold leading-8">{project.impact}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/35 px-5 py-8 sm:py-12 lg:px-8" aria-label={`${project.title} project gallery`}>
        <div className="mx-auto max-w-6xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted shadow-sm">
            <img data-genmb-img={`${project.title} featured screen`} src={project.images[activeImage].src} alt={project.images[activeImage].alt} width="1440" height="960" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
              <button onClick={previousImage} aria-label="Show previous project image" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]"><ArrowLeft size={17} /></button>
              <button onClick={nextImage} aria-label="Show next project image" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]"><ArrowRight size={17} /></button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {project.images.map((image, index) => (
              <button key={image.src} onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1}: ${image.alt}`} aria-pressed={activeImage === index} className={`aspect-[16/10] overflow-hidden rounded-md bg-muted transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${activeImage === index ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'}`}>
                <img data-genmb-img={`${project.title} gallery thumbnail ${index + 1}`} src={image.src} alt="" width="480" height="300" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">The story</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Designed to make progress feel simpler.</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{project.description}</p>
          </div>
          <aside className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
            <dl className="space-y-6">
              <div><dt className="text-sm font-semibold text-muted-foreground">My role</dt><dd className="mt-2 text-sm leading-6">{project.role}</dd></div>
              <div><dt className="text-sm font-semibold text-muted-foreground">Delivered</dt><dd className="mt-3 space-y-2">{project.services.map((service) => <div key={service} className="flex items-center gap-2 text-sm"><Check size={16} className="text-primary" />{service}</div>)}</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-t px-5 py-14 text-center lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Next step</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Have something worth making?</h2>
        <Link to="/" className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]">Let’s talk <ArrowRight size={17} /></Link>
      </section>
    </main>
  )
}
