import { HashRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import { ToastProvider } from './components/ToastProvider'
import HomePage from './pages/HomePage'
import ProjectDetailPage from './pages/ProjectDetailPage'

function Footer() {
  return (
    <footer className="border-t px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Alex Morgan. Designed with intention.</p>
        <a href="mailto:hello@alexmorgan.design" className="rounded-md font-medium text-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">hello@alexmorgan.design</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          </Routes>
          <Footer />
        </div>
      </ToastProvider>
    </HashRouter>
  )
}
