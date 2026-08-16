import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUpRight, Code2, Download, Layers3, Linkedin, Mail, Palette, Quote, Github, Dribbble, Sparkles, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Button from '../components/ui/button'
import ContactForm from '../components/ContactForm'
import ProjectCard from '../components/ProjectCard'
import { projectCategories, projects, testimonials, type ProjectCategory } from '../data/projects'
import { setPageMeta } from '../lib/utils'

export default function HomePage() {
  const location = useLocation()
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All work'>('All work')

  useEffect(() => {
    setPageMeta('Alex Morgan | Product Designer Portfolio', 'Alex Morgan is a product designer and frontend developer creating clear, high-converting digital experiences.')
  }, [])

  useEffect(() => {
    const section = new URLSearchParams(location.search).get('section')
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location.search])

  const filteredProjects = useMemo(
    () => activeCategory === 'All work' ? projects : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  )

  const clearFilters = () => setActiveCategory('All work')

  return (
    <main id="top">
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[34rem] max-w-5xl bg-[radial-gradient(circle_at_center,oklch(from_var(--primary)_l_c_h_/_0.12),transparent_68%)]" />
        <div className="mx-auto grid max-w-6xl items-end gap-12 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-sm"><Sparkles size={15} className="text-primary" /> Available for select collaborations</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">I make digital products feel <span className="text-primary">clear, useful, and human.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">I’m Alex Morgan, a product designer and frontend developer partnering with ambitious teams to turn complex ideas into useful, memorable experiences.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Explore selected work <ArrowDown size={17} /></Button>
              <Button variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Start a conversation <ArrowUpRight size={17} /></Button>
            </div>
          </div>
          <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm sm:p-7">
            <p className="text-sm font-semibold text-primary">Currently independent</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">Building thoughtful tools for people doing meaningful work.</p>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t pt-6">
              <div><p className="text-3xl font-semibold">8+</p><p className="mt-1 text-sm text-muted-foreground">years shaping products</p></div>
              <div><p className="text-3xl font-semibold">32</p><p className="mt-1 text-sm text-muted-foreground">launches with teams</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-y bg-muted/35 px-5 py-20 sm:py-28 lg:px-8" aria-labelledby="about-heading">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted shadow-sm">
            <img data-genmb-img="Alex Morgan portrait" src="https://images.pexels.com/photos/5924958/pexels-photo-5924958.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Portrait of Alex Morgan smiling in a studio" width="900" height="1125" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          </div>
          <div className="self-center">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">About</p>
            <h2 id="about-heading" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Strategy-minded design, brought all the way to the browser.</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">I work at the intersection of product thinking, visual systems, and front-end craft. That means fewer handoff gaps, stronger decisions, and digital experiences that stay coherent from the first sketch to the shipped interface.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Layers3, title: 'Product thinking', detail: 'Research, flows, and decisions that earn their place.' },
                { icon: Palette, title: 'Visual systems', detail: 'Distinctive, accessible interfaces built to scale.' },
                { icon: Code2, title: 'Front-end craft', detail: 'Responsive implementation with real-world care.' },
              ].map(({ icon: Icon, title, detail }) => (
                <div key={title} className="rounded-lg border bg-card p-5 text-card-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <Icon size={21} className="text-primary" />
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
                </div>
              ))}
            </div>
            <a href="/alex-morgan-resume.txt" download className="mt-8 inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]">
              <Download size={17} /> Download résumé
            </a>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 px-5 py-20 sm:py-28 lg:px-8" aria-labelledby="work-heading">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Selected work</p>
              <h2 id="work-heading" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">A few things I’m proud to have shaped.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">Each project balances a clear point of view with the needs of the people using it.</p>
          </div>
          <div className="mt-9 flex flex-wrap gap-2" aria-label="Filter projects by discipline">
            {projectCategories.map((category) => (
              <button key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${activeCategory === category ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground'}`}>
                {category}
              </button>
            ))}
          </div>
          {filteredProjects.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center rounded-lg border bg-card px-6 py-14 text-center shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><X size={22} /></div>
              <h3 className="mt-4 text-lg font-semibold">No work in this filter yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try another discipline to see a different set of case studies.</p>
              <Button className="mt-5" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </div>
      </section>

      <section className="border-y bg-muted/35 px-5 py-20 sm:py-28 lg:px-8" aria-labelledby="testimonials-heading">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Kind words</p><h2 id="testimonials-heading" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">A collaborative partner when the work matters.</h2></div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <Quote size={24} className="text-primary" />
                <blockquote className="mt-5 text-base leading-7">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t pt-5"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{testimonial.initials}</div><div><p className="text-sm font-semibold">{testimonial.name}</p><p className="text-xs text-muted-foreground">{testimonial.role}</p></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 px-5 py-20 sm:py-28 lg:px-8" aria-labelledby="contact-heading">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Contact</p>
            <h2 id="contact-heading" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Have a thoughtful problem to solve?</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">Tell me about the opportunity. I take on a small number of product, brand, and front-end collaborations each quarter.</p>
            <a href="mailto:hello@alexmorgan.design" className="mt-7 inline-flex items-center gap-2 text-base font-semibold text-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Mail size={18} className="text-primary" /> hello@alexmorgan.design</a>
            <div className="mt-8 flex items-center gap-2" aria-label="Social profiles">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="Alex Morgan on LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-background text-muted-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Linkedin size={18} /></a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Alex Morgan on GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-background text-muted-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Github size={18} /></a>
              <a href="https://dribbble.com" target="_blank" rel="noreferrer" aria-label="Alex Morgan on Dribbble" className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-background text-muted-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Dribbble size={18} /></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
