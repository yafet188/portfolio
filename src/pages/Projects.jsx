import { motion } from 'framer-motion'
import Nav from '../components/Nav'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import ContactSection from '../components/ContactSection'
import ProjCard from '../components/ProjCard'
import WorkInProgress from '../components/WorkInProgress'
import { projects } from '../data/projects'
import './InnerPage.css'
import './Projects.css'

const staggerReveal = (i = 0) => ({
  initial:   { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.08 },
})

export default function Projects() {
  return (
    <div className="inner-page">
      <Nav />
      <main className="inner-page__body">

        {/* ── Hero title ─────────────────────────────── */}
        <PageTitle>Projects</PageTitle>

        {/* ── Projects ───────────────────────────────── */}
        <section className="projects-page">
          {projects.length === 0 ? (
            <WorkInProgress />
          ) : (
            <div className="projects-page__grid">
              {projects.map((p, i) => (
                <motion.div key={p.slug} {...staggerReveal(i % 2)}>
                  <ProjCard project={p} />
                </motion.div>
              ))}
            </div>
          )}
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
