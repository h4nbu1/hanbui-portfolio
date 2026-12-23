import { gsap } from './motion.js'

// One place for page scrolling.
// Desktop with a fine pointer: a virtual scroll ported from the reference (readable/0zxf48tr0s5lq.js, S/I/z):
//   wheel on the larger axis x 0.5 into `target`, `current` follows with smoothing 0.22 normalised to 60fps,
//   dt capped at 0.05s, snap within 0.08px, the content is translated by -current inside a fixed viewport,
//   so window.scrollY stays 0. Arrow keys 18vh, PageUp/Down 82vh.
// Everything else (touch, reduced motion): the browser's own scroll, optionally smoothed by Lenis.
const WHEEL = 0.5
const SMOOTH = 0.22
const KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])
const clamp = (v, a, b) => Math.min(Math.max(a, v), Math.max(a, b))

export const scroll = {
  lenis: null,
  virtual: false,
  current: 0,
  target: 0,
  limit: 0,
  locked: false,
  covered: false, // a case, the menu or the contact sheet hides the page: its tickers rest
  wheelHook: null, // a section may take the wheel (Work gallery); returns true when it did
  content: null,
  viewport: null,

  // scroll position the page is drawn at right now
  y() {
    return this.virtual ? this.current : window.scrollY
  },
  // position of an element from the top of the page, independent of the current scroll
  docTop(el) {
    if (!this.virtual) return el.getBoundingClientRect().top + window.scrollY
    let t = 0
    while (el && el !== this.content) {
      t += el.offsetTop
      el = el.offsetParent
    }
    return t
  },
  // move the page by a distance in px (drag on the horizontal rail); smooth = ease it (release inertia)
  nudge(d, smooth = false) {
    if (this.virtual) this.target = clamp(this.target + d, 0, this.limit)
    else if (this.lenis) this.lenis.scrollTo(Math.max(0, window.scrollY + d), smooth ? { duration: 0.9 } : { immediate: true })
    else window.scrollTo({ top: Math.max(0, window.scrollY + d), behavior: smooth ? 'smooth' : 'instant' })
  },
  lock() {
    this.locked = true
    document.documentElement.style.overflow = 'hidden'
    if (!this.virtual) document.body.style.overflow = 'hidden'
    this.lenis?.stop()
  },
  unlock() {
    this.locked = false
    document.documentElement.style.overflow = this.virtual ? 'hidden' : ''
    if (!this.virtual) document.body.style.overflow = ''
    this.lenis?.start()
  },
  scrollTo(y, immediate = false) {
    if (this.virtual) {
      this.target = clamp(y, 0, this.limit)
      if (immediate) this.current = this.target
    } else if (this.lenis) this.lenis.scrollTo(y, { immediate })
    else window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' })
  },
  // a long, eased trip (the "Selected work" button): `target` itself moves smoothly, so the page never lurches at the start
  glide(y, dur = 1.5) {
    return new Promise((resolve) => {
      if (this.virtual) {
        gsap.killTweensOf(this)
        gsap.to(this, { target: clamp(y, 0, this.limit), duration: dur, ease: 'pageSpread', onComplete: resolve })
      } else if (this.lenis) {
        this.lenis.scrollTo(y, { duration: dur, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: resolve })
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' })
        setTimeout(resolve, dur * 1000)
      }
    })
  },
  toTop() {
    this.scrollTo(0, true)
  },
  measure() {
    if (!this.virtual || !this.content) return
    const c = this.content
    this.limit = Math.max(0, Math.max(c.scrollHeight, c.offsetHeight, c.getBoundingClientRect().height) - window.innerHeight)
    this.current = clamp(this.current, 0, this.limit)
    this.target = clamp(this.target, 0, this.limit)
  },

  // a pinned stage inside a tall section: CSS sticky does not work inside a transformed container,
  // so the stage is moved by the same `current` that moves the content
  pin(sec, stage) {
    let top = 0
    let range = 0
    const measure = () => {
      top = this.docTop(sec)
      range = Math.max(0, sec.offsetHeight - stage.offsetHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(sec)
    window.addEventListener('resize', measure)
    window.addEventListener('load', measure)
    const tick = () => {
      stage.style.transform = `translate3d(0,${clamp(this.current - top, 0, range).toFixed(3)}px,0)`
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
      stage.style.transform = ''
    }
  },

  enable(viewport, content) {
    this.virtual = true
    this.viewport = viewport
    this.content = content
    this.current = this.target = 0
    const root = document.documentElement
    const was = [root.style.overflow, document.body.style.overflow, document.body.style.overscrollBehavior]
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'none'
    this.measure()
    const ro = new ResizeObserver(() => this.measure())
    ro.observe(content)
    window.addEventListener('resize', onResize)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    viewport.addEventListener('scroll', onNativeScroll)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
      viewport.removeEventListener('scroll', onNativeScroll)
      this.virtual = false
      this.content = this.viewport = null
      this.current = this.target = 0
      root.style.overflow = was[0]
      document.body.style.overflow = was[1]
      document.body.style.overscrollBehavior = was[2]
    }
  },
}

const onResize = () => scroll.measure()
const onNativeScroll = (e) => {
  e.currentTarget.scrollTop = 0 // focus must not scroll the clipped viewport by itself
}
const onWheel = (e) => {
  if (scroll.locked || e.ctrlKey) return
  let d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
  if (e.deltaMode === 1) d *= 16
  else if (e.deltaMode === 2) d *= window.innerHeight
  e.preventDefault()
  gsap.killTweensOf(scroll)
  if (scroll.wheelHook?.(e)) return
  scroll.target = clamp(scroll.target + d * WHEEL, 0, scroll.limit)
}
const onKey = (e) => {
  if (scroll.locked || !KEYS.has(e.key) || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.target.closest?.('input, textarea, select, button, a, [contenteditable]') && e.key === ' ') return
  const vh = window.innerHeight
  const s = { ArrowDown: 0.18 * vh, ArrowUp: -0.18 * vh, PageDown: 0.82 * vh, PageUp: -0.82 * vh, ' ': (e.shiftKey ? -0.82 : 0.82) * vh }[e.key]
  e.preventDefault()
  gsap.killTweensOf(scroll)
  if (e.key === 'Home') scroll.target = 0
  else if (e.key === 'End') scroll.target = scroll.limit
  else scroll.target = clamp(scroll.target + s, 0, scroll.limit)
}
// keyboard focus on something off screen brings it into view
const onFocus = (e) => {
  if (scroll.locked || !scroll.content?.contains(e.target)) return
  if (e.target.closest?.('.work-stage, .about-stage')) return // pinned stages handle their own focus (Work.jsx reveal)
  const top = scroll.docTop(e.target) - scroll.current
  const h = e.target.offsetHeight || 0
  if (top < 80 || top + h > window.innerHeight - 40) scroll.scrollTo(scroll.docTop(e.target) - window.innerHeight * 0.33)
}

// The single tick that moves `current`. It is registered when this module loads, so it always runs
// before any component's own tick, and every consumer sees the same value in the same frame.
gsap.ticker.add((_t, dtMs) => {
  if (!scroll.virtual) return
  const dt = Math.min(Math.max(0, dtMs / 1000), 0.05)
  const diff = scroll.target - scroll.current
  if (!scroll.locked && diff !== 0) {
    scroll.current += diff * (1 - Math.pow(1 - SMOOTH, 60 * dt))
    if (Math.abs(scroll.target - scroll.current) < 0.08) scroll.current = scroll.target
  }
  scroll.content.style.transform = `translate3d(0,${(-scroll.current).toFixed(3)}px,0)`
})
