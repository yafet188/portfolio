import { useEffect } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const { pathname } = useLocation()
  const navType = useNavigationType()

  /* Start new pages at the top; Back and Forward keep their position */
  useEffect(() => {
    if (navType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, navType])

  return (
    <Routes>
      <Route path="/"                  element={<Home />} />
      <Route path="/about"             element={<About />} />
      <Route path="/projects"          element={<Projects />} />
      <Route path="/projects/:slug"    element={<ProjectDetail />} />
      <Route path="/experience"        element={<Experience />} />
      <Route path="/contact"           element={<Contact />} />
      <Route path="*"                  element={<NotFound />} />
    </Routes>
  )
}
