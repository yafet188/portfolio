import { motion } from 'framer-motion'
import Star from './Star'

const rise = delay => ({
  initial:    { opacity: 0, y: 50 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
})

/* Large page heading: letters rise in one by one, with the star below */
export default function PageTitle({ children }) {
  return (
    <div className="inner-page__intro">
      <h1 className="inner-page__title" aria-label={children}>
        {[...children.toUpperCase()].map((char, i) => (
          <motion.span key={i} aria-hidden="true" className="inner-page__title-char" {...rise(0.1 + i * 0.08)}>{char}</motion.span>
        ))}
      </h1>
      <motion.div {...rise(0.3)}><Star className="inner-page__star" /></motion.div>
    </div>
  )
}
