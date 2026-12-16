import { motion, useScroll, useTransform } from 'framer-motion'
import Nav from '../components/Nav'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import CourseCards from '../components/CourseCards'
import SocialIcons from '../components/SocialIcons'
import LogoAnimator from '../components/LogoAnimator'
import ContactSection from '../components/ContactSection'
import './InnerPage.css'
import './About.css'

export default function About() {
  /* The orange panel and signature drift right as the page scrolls */
  const { scrollYProgress } = useScroll()
  const panelX = useTransform(scrollYProgress, [0, 1], [25, 45])
  const signatureX = useTransform(scrollYProgress, [0, 1], [212, 242])

  return (
    <div className="inner-page">
      <Nav />
      <main className="inner-page__body">

        {/* ── Title ──────────────────────────────────── */}
        <PageTitle>About</PageTitle>

        <section className="about">
          {/* ── Photo + bio ──────────────────────────── */}
          <div className="about__top">
            <div className="about__photo-holder">
              <img
                src="https://framerusercontent.com/images/YpW2C6ke2yxbdWVIkU9ozeFoaBE.jpg"
                alt="Yafet Tegbaru"
                className="about__photo"
              />
              <motion.div className="about__signature" style={{ x: signatureX }} aria-hidden="true">
                <LogoAnimator still width={113} />
              </motion.div>
              <motion.div className="about__panel" style={{ x: panelX }}>
                <SocialIcons className="about__socials" />
              </motion.div>
            </div>

            <div className="about__bio">
              <p className="about__bio-main">
                I am currently pursuing a Bachelor of Science (Honours) in Computer Science
                with a Minor in User Experience (UX) Design at Wilfrid Laurier University.
                I'm in my fourth year of studies and have chosen to extend the program by an
                additional year to further deepen my understanding, gain more hands-on
                experience, and take advantage of additional learning and project opportunities
                that align with my career goals.
              </p>
              <p className="about__bio-sub">
                I'm passionate about blending art and technology to design visually engaging
                interfaces and enhance the overall digital experience for users.
              </p>
            </div>
          </div>

          <CourseCards />
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
