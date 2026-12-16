import { useRef, useEffect } from 'react'
import Star from './Star'
import './Ticker.css'

const SKILLS = [
  'TYPESCRIPT', 'JAVASCRIPT', 'REACT', 'C++',
  'HTML & CSS', 'NODE.JS', 'PYTHON', 'UI/UX DESIGN',
].map(label => ({ label }))

/* Endless marquee. Pass items with an href to make them links. */
export default function Ticker({ items = SKILLS, size = 'md', speed = 30, hoverFactor = 1 }) {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf
    let last
    let offset = 0
    let rate = 1

    const tick = (now) => {
      const half = track.scrollWidth / 2
      const dt = last === undefined ? 0 : Math.min(now - last, 100) / 1000
      last = now
      /* Ease towards the hover speed */
      const target = track.matches(':hover') ? hoverFactor : 1
      rate += (target - rate) * Math.min(dt * 5, 1)
      if (half > 0) offset = (offset + speed * rate * dt) % half
      track.style.transform = `translateX(${-offset}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speed, hoverFactor])

  /* Two identical halves, so jumping back by one half is invisible */
  const half = [...items, ...items]

  return (
    <div className={`ticker ticker--${size}`}>
      <div className="ticker__track" ref={trackRef}>
        {[0, 1].map(copy => (
          <div key={copy} className="ticker__half" aria-hidden={copy === 1}>
            {half.map(({ label, href }, i) => {
              const repeat = copy === 1 || i >= items.length
              return (
                <span key={i} className="ticker__cell" aria-hidden={repeat}>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="ticker__item" tabIndex={repeat ? -1 : undefined}>{label}</a>
                  ) : (
                    <span className="ticker__item">{label}</span>
                  )}
                  <Star className="ticker__star" />
                </span>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
