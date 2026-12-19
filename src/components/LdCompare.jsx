import { useEffect, useRef } from 'react'
import { asset } from '../asset.js'
import { gsap } from '../motion.js'

// The old and the new LocalizeDirect home page laid over each other.
// The divider is dragged left and right. Scrolling moves both pages, kept in step section by section,
// so the hero faces the hero, the services face the services and the footer faces the footer.
const W0 = 1195 // coordinates below are measured on a 1195px wide page
const OLD = { src: '/work/localizedirect/site-old.jpg', w: 2200, h: 6959, knots: [0, 800, 1520, 2800, 3330, 3780] }
const NEW = { src: '/work/localizedirect/site-new.jpg', w: 2200, h: 9430, knots: [0, 760, 2020, 4000, 4640, 5130] }
const PAIR = OLD.knots.slice(1).map((o, i) => Math.max(o - OLD.knots[i], NEW.knots[i + 1] - NEW.knots[i]))
const SYNC = PAIR.reduce((a, v, i) => (a.push(a[i] + v), a), [0]) // scroll positions where the sections line up
const TOTAL = SYNC[SYNC.length - 1]

const interp = (s, xs, ys) => {
  for (let i = 1; i < xs.length; i++) {
    if (s <= xs[i]) return ys[i - 1] + ((s - xs[i - 1]) / (xs[i] - xs[i - 1])) * (ys[i] - ys[i - 1])
  }
  return ys[ys.length - 1]
}

export default function LdCompare({ reduced }) {
  const box = useRef(null)
  const view = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const layer = useRef(null)
  const imgO = useRef(null)
  const imgN = useRef(null)
  const cue = useRef(null)
  const x = useRef({ v: 50 })
  const touched = useRef(false)

  const set = (v) => {
    v = Math.max(4, Math.min(96, v))
    x.current.v = v
    layer.current.style.clipPath = `inset(0 0 0 ${v}%)`
    bar.current.style.left = `${v}%`
    bar.current.setAttribute('aria-valuenow', Math.round(v))
  }

  // size the scroll track and place both pages for the current scroll position
  useEffect(() => {
    const place = () => {
      const k = view.current.clientWidth / W0 // css px per page px
      const vh = view.current.clientHeight
      track.current.style.height = `${TOTAL * k}px`
      const s = Math.min(view.current.scrollTop / k, TOTAL - vh / k)
      const clampTop = (img, knots) => Math.min(interp(s, SYNC, knots), (img.h * W0) / img.w - vh / k)
      imgO.current.style.transform = `translate3d(0,${(-clampTop(OLD, OLD.knots) * k).toFixed(1)}px,0)`
      imgN.current.style.transform = `translate3d(0,${(-clampTop(NEW, NEW.knots) * k).toFixed(1)}px,0)`
      if (view.current.scrollTop > 8 && cue.current) cue.current.style.opacity = 0
    }
    place()
    const el = view.current
    el.addEventListener('scroll', place, { passive: true })
    const ro = new ResizeObserver(place)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', place)
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    set(50)
    if (reduced) return
    let tw
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || touched.current) return
        io.disconnect()
        tw = gsap
          .timeline({ delay: 0.7 })
          .to(x.current, { v: 34, duration: 0.9, ease: 'power2.inOut', onUpdate: () => set(x.current.v) })
          .to(x.current, { v: 66, duration: 1.2, ease: 'power2.inOut', onUpdate: () => set(x.current.v) })
          .to(x.current, { v: 50, duration: 0.9, ease: 'power2.inOut', onUpdate: () => set(x.current.v) })
        bar.current.classList.add('hint')
      },
      { threshold: 0.6 },
    )
    io.observe(box.current)
    return () => {
      io.disconnect()
      tw && tw.kill()
    }
  }, [reduced])

  const stop = () => {
    touched.current = true
    gsap.killTweensOf(x.current)
    bar.current.classList.remove('hint')
  }
  const down = (e) => {
    e.stopPropagation()
    stop()
    bar.current.setPointerCapture(e.pointerId)
    bar.current.dataset.drag = '1'
  }
  const move = (e) => {
    if (!bar.current.dataset.drag) return
    const r = box.current.getBoundingClientRect()
    set(((e.clientX - r.left) / r.width) * 100)
  }
  const up = () => {
    delete bar.current.dataset.drag
  }
  const key = (e) => {
    const d = e.key === 'ArrowLeft' ? -5 : e.key === 'ArrowRight' ? 5 : 0
    if (d) {
      e.preventDefault()
      stop()
      set(x.current.v + d)
    }
  }

  return (
    <div className="ldc" ref={box}>
      <div className="ldc-view" ref={view} data-lenis-prevent tabIndex={0} aria-label="Old and new home page, scrollable">
        <div className="ldc-track" ref={track}>
          <div className="ldc-pin">
            <div className="ldc-old">
              <img ref={imgO} src={asset(OLD.src)} width={OLD.w} height={OLD.h} alt="" draggable={false} />
            </div>
            <div className="ldc-new" ref={layer}>
              <img ref={imgN} src={asset(NEW.src)} width={NEW.w} height={NEW.h} alt="" draggable={false} />
            </div>
          </div>
        </div>
      </div>
      <span className="ldc-cue" ref={cue} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 9l6 6 6-6" fill="none" stroke="#0b2a3c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <div
        className="ldc-bar"
        ref={bar}
        role="slider"
        tabIndex={0}
        aria-label="Compare old and new"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={50}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      >
        <span className="ldc-knob">
          <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
            <circle cx="22" cy="22" r="22" fill="#fff" />
            <path d="M17 14l-8 8 8 8M27 14l8 8-8 8" fill="none" stroke="#0b2a3c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  )
}
