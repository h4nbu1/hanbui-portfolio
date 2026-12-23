import { useEffect, useRef } from 'react'
import { gsap } from '../motion.js'
import { scroll } from '../scroll.js'
import { intro } from '../intro.js'

// A plain text link at the foot of the opening: ends the opening and goes straight to Selected work.
export default function SkipToWork() {
  const el = useRef(null)
  useEffect(() => {
    const tick = () => {
      const w = document.querySelector('.work')
      const b = el.current
      if (!w || !b) return
      const hide = scroll.covered || scroll.y() > scroll.docTop(w) - window.innerHeight * 0.6
      b.classList.toggle('is-hidden', hide)
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])
  const go = () => {
    intro.skip?.()
    const w = document.querySelector('.work')
    if (w) requestAnimationFrame(() => scroll.scrollTo(scroll.docTop(w)))
  }
  return (
    <button type="button" className="skip-work" ref={el} onClick={go}>
      Selected work <span aria-hidden="true">↓</span>
    </button>
  )
}
