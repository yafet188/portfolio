import SectionTitle from './SectionTitle'
import ContactForm from './ContactForm'
import './ContactSection.css'

/* `linked` points the heading at /contact; off on the Contact page itself */
export default function ContactSection({ linked = true }) {
  return (
    <section className="contact-section">
      <SectionTitle label="CONTACT" to={linked ? '/contact' : undefined} />

      <div className="contact-section__grid">
        <div className="contact-section__left">
          <p className="contact-section__blurb">
            Interested in collaborating or want to chat about my work? Feel free to
            reach out—I'm always open to new opportunities and conversations!
          </p>
          <div className="contact-section__details">
            <span>Kitchener, ON, CA</span>
            <a href="mailto:tegbaruyafet18@gmail.com">tegbaruyafet18@gmail.com</a>
            <a href="https://yafetegbaru.com" target="_blank" rel="noreferrer">www.yafetegbaru.com</a>
          </div>
        </div>

        <ContactForm />
      </div>

      <div className="contact-section__copyright">
        <span>© Yafet Tegbaru {new Date().getFullYear()} - All rights reserved.</span>
        <span className="contact-section__credit">Designed &amp; developed by Yafet Tegbaru</span>
      </div>
    </section>
  )
}
