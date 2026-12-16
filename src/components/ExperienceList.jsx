import { motion } from 'framer-motion'
import { currentRole, internship, volunteering } from '../data/experience'
import './ExperienceList.css'

const reveal = {
  initial:     { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-60px' },
  transition:  { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
}

function ExpItem({ exp }) {
  return (
    <motion.article className="exp__item" {...reveal}>
      <a href={exp.link} target="_blank" rel="noopener noreferrer" className="exp__logo" style={{ '--accent': exp.accent }}>
        <img src={exp.img} alt={exp.company} />
      </a>
      <h4 className="exp__company">{exp.company}</h4>
      <div className="exp__meta">
        <p className="exp__role">{exp.role}</p>
        <p className="exp__period">{exp.period}</p>
      </div>
      <p className="exp__desc">{exp.desc}</p>
    </motion.article>
  )
}

/* Used on both Home and the Experience page */
export default function ExperienceList() {
  return (
    <div className="exp">
      <ExpItem exp={currentRole} />
      <ExpItem exp={internship} />
      <motion.h3 className="exp__label" {...reveal}>VOLUNTEERING</motion.h3>
      <ExpItem exp={volunteering} />
    </div>
  )
}
