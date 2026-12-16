import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import './WorkInProgress.css'

/* Stands in for the project cards while there are none to show */
export default function WorkInProgress() {
  return (
    <div className="wip">
      <SectionTitle label="WORK IN PROGRESS" />
      <motion.p
        className="wip__text"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        I'm working on something new. Check back soon!
      </motion.p>
    </div>
  )
}
