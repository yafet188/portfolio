import { Link } from 'react-router-dom'
import './SectionTitle.css'

/* Sticky heading with a rule. When it links somewhere, hovering turns the
   orange end of the rule into an arrow. */
export default function SectionTitle({ label, to }) {
  const body = (
    <>
      <h2 className="section-title__label">{label}</h2>
      <span className="section-title__rule" aria-hidden="true">
        <span className="section-title__line" />
        <span className="section-title__accent" />
        {to && (
          <svg className="section-title__chevron" width="20" height="30" viewBox="0 0 20 30" fill="none">
            <path d="M2 2 L17 15 L2 28" stroke="currentColor" strokeWidth="4" />
          </svg>
        )}
      </span>
    </>
  )

  return (
    <div className="section-title">
      {to
        ? <Link to={to} className="section-title__row section-title__row--link">{body}</Link>
        : <div className="section-title__row">{body}</div>}
    </div>
  )
}
