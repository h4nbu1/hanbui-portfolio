import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from '../motion.js'
import { scroll } from '../scroll.js'
import Hero from './Hero.jsx'
import HeroGL from './HeroGL.jsx'
import AboutScroll from './AboutScroll.jsx'
import Work from './Work.jsx'
import SkipToWork from './SkipToWork.jsx'

const canWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Home: opening, introduction, work, contact. One page, one vertical scroll.
// Desktop with a fine pointer and WebGL: virtual scroll (scroll.js) + curved picture field (HeroGL.jsx).
// Touch, reduced motion, no WebGL: the browser's own scroll (Lenis smoothing) and the DOM opening (Hero.jsx).
export default function HomePage({ withPicture, others, onOpen, reduced, mobile, preview = false }) {
  const viewport = useRef(null)
  const content = useRef(null)
  const [gl] = useState(() => canWebGL())
  const [virtual] = useState(() => !preview && !reduced && !mobile && window.matchMedia('(hover: hover) and (pointer: fine)').matches && canWebGL())

  useLayoutEffect(() => {
    if (!virtual) return
    return scroll.enable(viewport.current, content.current)
  }, [virtual])

  useEffect(() => {
    if (preview || reduced || virtual) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.85 })
    scroll.lenis = lenis
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      scroll.lenis = null
    }
  }, [preview, reduced, virtual])

  if (preview) {
    return (
      <main className="page page-home" data-page="home">
        <Hero preview reduced={reduced} mobile={mobile} />
      </main>
    )
  }
  const body = (
    <>
      {gl ? <HeroGL reduced={reduced} /> : <Hero reduced={reduced} mobile={mobile} />}
      <AboutScroll reduced={reduced} virtual={virtual} />
      <Work withPicture={withPicture} others={others} onOpen={onOpen} reduced={reduced} virtual={virtual} />
    </>
  )
  return (
    <main className="page page-home" data-page="home" data-virtual={virtual || undefined}>
      <SkipToWork />
      {virtual ? (
        <div className="vs-viewport" ref={viewport}>
          <div className="vs-content" ref={content}>
            {body}
          </div>
        </div>
      ) : (
        body
      )}
    </main>
  )
}
