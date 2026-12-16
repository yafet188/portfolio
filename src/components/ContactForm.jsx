import { useState } from 'react'

/* The ID at the end of your Formspree form address: formspree.io/f/<ID> */
const FORMSPREE_ID = 'xkgzvwvl'

const EMAIL = 'tegbaruyafet18@gmail.com'

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async e => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    setStatus('sending')
    try {
      if (!FORMSPREE_ID) throw new Error('Formspree ID is not set in ContactForm.jsx')
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`Formspree responded with ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <form className="contact-section__form" onSubmit={handleSubmit}>
      <div className="contact-section__row">
        <input type="text" name="name" placeholder="Full Name" aria-label="Full name" autoComplete="name" required />
        <input type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
      </div>
      <textarea name="message" placeholder="Message..." aria-label="Message" required />
      {/* Hidden from people; Formspree discards messages that fill it in */}
      <input type="text" name="_gotcha" className="contact-section__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="contact-section__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send'}
      </button>
      <div role="status">
        {status === 'sent' && <p className="contact-section__status">Thanks! Your message has been sent.</p>}
        {status === 'error' && (
          <p className="contact-section__status">
            Sorry, your message didn't send. Please try again or email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
