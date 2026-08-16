import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from './ui/button'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'))
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(null)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (mostVisible) setActiveSection(mostVisible.target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )
    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [location.pathname])

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate(id === 'top' ? '/' : `/?section=${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <button onClick={() => scrollToSection('top')} className="rounded-md text-base font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          Alex<span className="text-primary">.</span>
        </button>
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${activeSection === section.id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            className="h-10 min-h-10 w-10 p-0"
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </Button>
          <Button className="hidden sm:inline-flex" onClick={() => scrollToSection('contact')}>Start a project</Button>
        </div>
      </div>
    </header>
  )
}
