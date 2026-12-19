import { useContext, useEffect, useRef } from 'react'
import { SplitText } from 'gsap/SplitText'
import { gsap } from '../motion.js'
import { RevealCtx } from './Reveal.jsx'

gsap.registerPlugin(SplitText)

// Text that rises line by line out of a mask (Brandon Yasin reference, case detail: SplitText lines with a mask,
// yPercent 100 to 0, 1s power2.out, stagger .08, when the paragraph reaches 85% of the viewport). The lines are
// re-cut when the width changes. Reduced motion: the text is simply there.
export default function Lines({ as: Tag = 'span', delay = 0, stagger = 0.08, className = '', children, ...rest }) {
  const ctx = useContext(RevealCtx)
  const ref = useRef(null)
  const when = ctx.when ?? true
  useEffect(() => {
    const el = ref.current
    if (!el || !when) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('lines-ready')
      return
    }
    let shown = false
    let split = null
    let tween = null
    let io = null
    const justify = (s) => {
      if (getComputedStyle(el).textAlign !== 'justify') return
      s.lines.forEach((l, i) => (l.style.textAlignLast = i < s.lines.length - 1 ? 'justify' : 'start'))
    }
    const make = () => {
      split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'ln',
        autoSplit: true,
        onSplit: (s) => {
          justify(s)
          el.classList.add('lines-ready')
          if (shown) {
            gsap.set(s.lines, { yPercent: 0 })
            return
          }
          gsap.set(s.lines, { yPercent: 100 })
        },
      })
    }
    const run = () => {
      shown = true
      tween = gsap.to(split.lines, { yPercent: 0, duration: 1, ease: 'power2.out', stagger, delay })
    }
    let dead = false
    const start = () => {
      if (dead) return
      make()
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io.disconnect()
            run()
          }
        },
        { root: ctx.root?.current ?? null, rootMargin: '0px 0px -12% 0px' },
      )
      io.observe(el)
    }
    if (document.fonts?.ready) document.fonts.ready.then(start)
    else start()
    return () => {
      dead = true
      io?.disconnect()
      tween?.kill()
      split?.revert()
      el.classList.remove('lines-ready')
    }
  }, [when, delay, stagger])
  return (
    <Tag ref={ref} className={`lines ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
