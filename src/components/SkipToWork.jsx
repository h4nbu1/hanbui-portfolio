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
  const go = async () => {
    const w = document.querySelector('.work')
    if (!w) return
    const canvas = document.querySelector('.hero-canvas')
    if (intro.skip && canvas) {
      // the opening is still playing: fade the pictures out first, so they do not snap into place
      await new Promise((r) => gsap.to(canvas, { opacity: 0, duration: 0.25, ease: 'power1.out', onComplete: r }))
      intro.skip()
      gsap.to(canvas, { opacity: 1, duration: 0.5, delay: 0.6 })
    } else intro.skip?.()
    await scroll.glide(scroll.docTop(w), 1.5)
  }
  return (
    <button type="button" className="skip-work" ref={el} onClick={go}>
      Selected work <span aria-hidden="true">↓</span>
    </button>
  )
}
