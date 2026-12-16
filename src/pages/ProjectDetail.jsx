import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ProjCard, { displayTitle } from '../components/ProjCard'
import { projects } from '../data/projects'
import './InnerPage.css'
import './ProjectDetail.css'

const reveal = {
  initial:     { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-60px' },
  transition:  { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
}

function Fact({ label, children }) {
  return (
    <div className="proj-detail__fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(p => p.slug === slug)

  if (!project) return <Navigate to="/projects" replace />

  const related = projects.filter(p => p.slug !== slug).slice(0, 2)

  return (
    <div className="inner-page">
      <Nav />
      <main className="inner-page__body proj-detail" key={slug}>
        <motion.h1 className="proj-detail__title" {...reveal}>{displayTitle(project)}</motion.h1>

        <motion.dl className="proj-detail__facts" {...reveal}>
          <Fact label="Service">{project.service}</Fact>
          <Fact label="Date">{project.date}</Fact>
          {project.languages && <Fact label="Languages/Libraries">{project.languages}</Fact>}
        </motion.dl>

        <motion.div className="proj-detail__text" {...reveal}>
          <p>{project.description}</p>
          {project.link && (
            <p>
              Feel free to check out the link here: <a href={project.link} target="_blank" rel="noopener noreferrer">GitHub Portfolio</a>
            </p>
          )}
        </motion.div>

        {project.video && (
          <motion.div className="proj-detail__video" {...reveal}>
            <video src={project.video} autoPlay loop muted playsInline aria-label={`${project.title} demo`} />
          </motion.div>
        )}
        <motion.img src={project.image} alt="" className="proj-detail__image" {...reveal} />

        <section className="proj-detail__related">
          <div className="proj-detail__related-header">
            <h2>RELATED PROJECTS</h2>
            <Link to="/projects">VIEW ALL PROJECTS</Link>
          </div>
          <div className="proj-detail__related-grid">
            {related.map(p => <ProjCard key={p.slug} project={p} plain />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
