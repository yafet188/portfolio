import Ticker from './Ticker'
import './Footer.css'

const socials = [
  { label: 'FB',  href: 'https://www.facebook.com/yafet.tegbaru/' },
  { label: 'LIN', href: 'https://www.linkedin.com/in/yafet-tegbaru/' },
  { label: 'GHB', href: 'https://github.com/yafet188' },
]

/* Pinned to the bottom of the window underneath the page body, so it is
   uncovered as the body scrolls away. */
export default function Footer() {
  return (
    <footer className="footer">
      <Ticker items={socials} size="lg" speed={100} hoverFactor={0.3} />
    </footer>
  )
}
