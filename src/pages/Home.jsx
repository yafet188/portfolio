import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import Nav from '../components/Nav'
import Ticker from '../components/Ticker'
import Star from '../components/Star'
import SectionTitle from '../components/SectionTitle'
import ContactSection from '../components/ContactSection'
import ExperienceList from '../components/ExperienceList'
import CourseCards from '../components/CourseCards'
import Footer from '../components/Footer'
import ProjCard from '../components/ProjCard'
import WorkInProgress from '../components/WorkInProgress'
import { projects } from '../data/projects'
import './Home.css'

/* ── Animation variants ────────────────────────────── */
const heroContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
}

const revealProps = {
  initial:   { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true, margin: '-80px' },
  transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
}

const staggerReveal = (i = 0) => ({
  initial:   { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.08 },
})

export default function Home() {
  /* ── Spring-based mouse parallax (matches Framer intensity: 0.12) ── */
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 90, damping: 28, mass: 0.8 })
  const y = useSpring(rawY, { stiffness: 90, damping: 28, mass: 0.8 })

  useEffect(() => {
    const handleMouse = (e) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      rawX.set((e.clientX - cx) * 0.12)
      rawY.set((e.clientY - cy) * 0.12)
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [rawX, rawY])

  return (
    <div className="home">
      <Nav />

      <main className="home__body">
        {/* ── HERO ─────────────────────────────────────── */}
        <motion.section className="hero" variants={heroContainer} initial="hidden" animate="show">
          <motion.p className="hero__eyebrow" variants={heroItem}>BRINGING IDEAS INTO REALITY</motion.p>

          <div className="hero__name-wrap">
            <h1 className="hero__name" aria-label="Yafet Tegbaru">
              {/* Each letter of YAFET rises in one by one, then TEGBARU fades in */}
              <span className="hero__first" aria-hidden="true">
                {'YAFET'.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    className="hero__char"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <motion.span
                className="hero__last"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.7 }}
              >
                TEGBARU
              </motion.span>
            </h1>

            {/* Photo pops in after the name and follows the mouse */}
            <motion.div
              className="hero__photo-parallax"
              style={{ x, y }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <div className="hero__photo">
                <img src="/img/portfolio.jpg" alt="Yafet Tegbaru" />
              </div>
            </motion.div>
          </div>

          <motion.div className="hero__star" variants={heroItem}><Star /></motion.div>

          <motion.p className="hero__bio" variants={heroItem}>
            I'm Yafet Tegbaru — a passionate designer and a WLU alumnus with a background in Computer Science and UX Design. I am
            dedicated to creating meaningful digital experiences for people.
          </motion.p>

          <motion.div className="hero__scroll" variants={heroItem} aria-hidden="true">
            <div className="hero__scroll-bar"><div className="hero__scroll-fill" /></div>
            <span className="hero__scroll-label">SCROLL</span>
          </motion.div>
        </motion.section>

        <div className="home__ticker"><Ticker /></div>

        {/* ── EXPERIENCE ───────────────────────────────── */}
        <section className="home__section" id="experience">
          <SectionTitle label="EXPERIENCE" to="/experience" />
          <ExperienceList />
        </section>

        {/* ── PROJECTS ─────────────────────────────────── */}
        <section className="home__section" id="projects">
          {projects.length === 0 ? (
            <WorkInProgress />
          ) : (
            <>
              <SectionTitle label="PROJECTS" to="/projects" />
              <div className="home-proj">
                <motion.p className="home-proj__intro" {...revealProps}>
                  Click on any of the projects below to see what I've accomplished and what I'm currently working on!
                </motion.p>
                <div className="home-proj__grid">
                  {projects.map((p, i) => (
                    <motion.div key={p.slug} {...staggerReveal(i % 2)}>
                      <ProjCard project={p} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>

        {/* ── ABOUT ────────────────────────────────────── */}
        <section className="home__section" id="about">
          <SectionTitle label="ABOUT" to="/about" />
          <div className="home-about">
            <div className="home-about__bio">
              <motion.p className="home-about__bio-large" {...revealProps}>
                I have pursued a BSc (Honours) in Computer Science with a Minor in UX Design
                from Wilfrid Laurier University. I am currently the Director of Operations at MDW Group Africa,
                where I oversee technical operations and systems infrastructure, driving process optimization and cross-functional
                coordination to support organizational growth.
              </motion.p>
              <motion.p className="home-about__bio-small" {...revealProps}>
                I'm passionate about blending art and technology to design visually engaging
                interfaces and enhance the overall digital experience for users.
              </motion.p>
            </div>
            <CourseCards />
          </div>
        </section>

        <div className="home__ticker"><Ticker /></div>

        {/* ── CONTACT ──────────────────────────────────── */}
        <div className="home__section"><ContactSection /></div>
      </main>

      <Footer />
    </div>
  )
}
