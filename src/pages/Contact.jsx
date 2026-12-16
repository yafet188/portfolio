import Nav from '../components/Nav'
import PageTitle from '../components/PageTitle'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import './InnerPage.css'

export default function Contact() {
  return (
    <div className="inner-page">
      <Nav />
      <main className="inner-page__body">
        <PageTitle>Contact</PageTitle>
        <ContactSection linked={false} />
      </main>
      <Footer />
    </div>
  )
}
