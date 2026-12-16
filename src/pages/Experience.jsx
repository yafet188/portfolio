import Nav from '../components/Nav'
import PageTitle from '../components/PageTitle'
import SectionTitle from '../components/SectionTitle'
import ExperienceList from '../components/ExperienceList'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import './InnerPage.css'
import './Experience.css'

export default function Experience() {
  return (
    <div className="inner-page">
      <Nav />
      <main className="inner-page__body">
        <PageTitle>Experience</PageTitle>

        <section className="exp-page">
          <SectionTitle label="EXPERIENCE" />
          <ExperienceList />
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
