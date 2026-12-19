import { useEffect, useRef } from 'react'
import { asset } from '../asset.js'
import { profile } from '../data.js'
import { gsap } from '../motion.js'

// Portrait and sentence, driven by scroll progress with the reference's formulas
// (MOTION_SETTINGS.json, about): progress p = clamp01((vh - top) / (vh + height)),
// portrait enter easeOutQuart(p/.18), exit easeInOutCubic((p-.82)/.16),
// word enter easeOutQuart((p-(.06+.14r))/.28), exit easeInOutCubic((p-(.58+.12r))/.16).
const TEXT =
  'Hi, I’m Han. I’m a UX/UI designer in Saigon, making everyday apps and websites feel simple and friendly. I also work on graphic design and motion, so one idea can travel from the interface to the brand to the film.'

const c01 = (v) => Math.max(0, Math.min(1, v))
const outQuart = (t) => 1 - Math.pow(1 - t, 4)
const inOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const lerp = (a, b, t) => a + (b - a) * t

export default function AboutScroll({ reduced }) {
  const sec = useRef(null)
  const photo = useRef(null)
  const words = TEXT.split(' ')

  // plays once when the section comes into view; afterwards it simply scrolls away with the page (nothing is held)
  useEffect(() => {
    if (reduced) return
    const ws = sec.current.querySelectorAll('.w')
    gsap.set(photo.current, { opacity: 0, y: 28, scale: 0.96 })
    gsap.set(ws, { opacity: 0, y: 22 })
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        gsap.to(photo.current, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power2.out' })
        gsap.to(ws, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.035, delay: 0.25 })
      },
      { threshold: 0.3 },
    )
    io.observe(sec.current)
    return () => io.disconnect()
  }, [reduced])

  return (
    <section className="about-s" ref={sec} aria-labelledby="about-h" data-static={reduced || undefined}>
      <div className="about-stage">
        <h2 id="about-h" className="sr">
          About
        </h2>
        <figure className="about-s-photo" ref={photo}>
          <img src={asset(profile.photo.src)} width={profile.photo.w} height={profile.photo.h} alt={profile.photo.alt} />
        </figure>
        <p className="about-s-text">
          {words.map((w, i) => (
            <span key={i} className="w">
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
