import { useEffect, useLayoutEffect, useRef } from 'react'
import { asset } from '../asset.js'
import { gsap } from '../motion.js'
import { scroll } from '../scroll.js'
import { intro } from '../intro.js'

// Opening: pictures arrive, stack in the middle, then scatter into the page.
// Timings from the reference bundle (MOTION_SETTINGS.json): gather 1.3s with 0.07s stagger,
// hold 0.25s, scatter 1.5s with 0.08s stagger, ready-to-gather delay 0.12s.
// Differences from the reference, on purpose: plain DOM and CSS transforms instead of WebGL planes,
// so the curved "drum" bend while scrolling is not reproduced.
const GATHER = 1.3
const G_STEP = 0.07
const HOLD = 0.25
const SCATTER = 1.5
const S_STEP = 0.08
const READY = 0.12

const TILES = [
  { src: '/work/home/keychain.jpg', pos: '50% 50%', x: 5, y: 10, w: 15, d: 1.25 },
  { src: '/work/home/opera.jpg', pos: '50% 50%', x: 60, y: 6, w: 20, d: 0.9 },
  { src: '/work/home/board.jpg', pos: '50% 50%', x: 33, y: 38, w: 12, d: 1.5 },
  { src: '/work/home/room.jpg', pos: '50% 50%', x: 79, y: 50, w: 14, d: 1.1 },
  { src: '/work/home/cup.jpg', pos: '50% 50%', x: 40, y: 64, w: 15, d: 0.8 },
  { src: '/work/home/poster.jpg', pos: '50% 50%', x: 47, y: 100, w: 14, d: 1.4 },
  { src: '/work/home/illus.jpg', pos: '50% 50%', x: 71, y: 128, w: 16, d: 1 },
  { src: '/work/home/lotus.jpg', pos: '50% 50%', x: 20, y: 150, w: 14, d: 1.3 },
]

export { intro }

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export default function Hero({ preview = false, reduced, mobile, onDone }) {
  const root = useRef(null)
  const title = useRef(null)
  const play = !preview && !intro.done && !reduced && !mobile

  // intro
  useLayoutEffect(() => {
    if (!play) {
      intro.done = intro.done || !preview
      onDone?.()
      return
    }
    const el = root.current
    const tiles = [...el.querySelectorAll('.hero-tile')]
    const imgs = [...el.querySelectorAll('.hero-tile img')]
    scroll.lock()
    let tl
    let dead = false
    const vw = window.innerWidth
    const vh = window.innerHeight
    const sh = Math.min(vh * 0.5, 520)
    const sw = sh * 0.75

    const run = () => {
      if (dead) return
      tiles.forEach((t, i) => {
        const r = t.getBoundingClientRect()
        const dx = vw / 2 - (r.left + r.width / 2)
        const dy = vh / 2 - (r.top + r.height / 2)
        const sc = sw / r.width
        gsap.set(t, { visibility: 'visible', zIndex: i, x: (i % 2 ? 1 : -1) * vw * 0.6 + dx, y: dy + vh * (0.9 + 0.12 * i), rotation: -23, scale: sc })
      })
      tl = gsap.timeline({
        delay: READY,
        onComplete: () => {
          intro.done = true
          gsap.set(tiles, { clearProps: 'zIndex' })
          scroll.unlock()
          onDone?.()
        },
      })
      tiles.forEach((t, i) => {
        const r = { dx: vw / 2 - (t.offsetLeft + t.offsetWidth / 2), dy: vh / 2 - (t.offsetTop + t.offsetHeight / 2) }
        tl.to(t, { x: r.dx, y: r.dy, rotation: 0, duration: GATHER, ease: 'power3.inOut' }, i * G_STEP)
      })
      const scatterAt = GATHER + G_STEP * tiles.length + HOLD
      tiles.forEach((t, i) => tl.to(t, { x: 0, y: 0, scale: 1, rotation: 0, duration: SCATTER, ease: 'power3.out' }, scatterAt + i * S_STEP))
      tl.fromTo(title.current, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'pageSpread' }, scatterAt + 0.3)
    }
    // loading phase: wait until the pictures are decoded
    gsap.set(title.current, { yPercent: 110 })
    const wait = Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 3000))])
    wait.then(run)
    return () => {
      dead = true
      tl?.kill()
      scroll.unlock()
    }
  }, [])

  // after the intro: scroll parallax and pointer parallax
  useEffect(() => {
    if (preview || reduced || mobile) return
    const el = root.current
    const ins = [...el.querySelectorAll('.hero-tile-in')]
    const m = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e) => {
      m.tx = (e.clientX / window.innerWidth) * 2 - 1
      m.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)
    const tick = (_t, dtMs) => {
      if (scroll.covered) return
      const dt = Math.min(dtMs / 1000, 0.05)
      const k = 1 - Math.exp(-3.5 * dt) // pointer damp lambda 3.5
      m.x += (m.tx - m.x) * k
      m.y += (m.ty - m.y) * k
      const sy = window.scrollY
      if (sy > window.innerHeight * 3) return
      ins.forEach((n, i) => {
        const d = TILES[i].d
        const py = clamp(-sy * (d - 0.84) * 0.24, -90, 90) // scroll parallax from the reference
        n.style.transform = `translate3d(${(m.x * 0.45 * d * 60).toFixed(1)}px, ${(py - m.y * 0.3 * d * 40).toFixed(1)}px, 0)`
      })
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('pointermove', onMove)
    }
  }, [preview, reduced, mobile])

  return (
    <section className="hero" ref={root} data-intro={play || undefined} aria-label="Introduction">
      <div className="hero-tiles" aria-hidden="true">
        {TILES.map((t, i) => (
          <div key={i} className="hero-tile" style={{ '--x': t.x, '--y': t.y, '--w': t.w }}>
            <div className="hero-tile-in">
              <img src={asset(t.src)} alt="" draggable={false} style={{ objectPosition: t.pos }} />
            </div>
          </div>
        ))}
      </div>
      <h1 className="hero-title">
        <span className="mask hero-mask">
          <span className="mask-in gs-in" ref={title}>
            <strong>Han Bui</strong>
            <span>UX/UI designer who also does graphic design and motion. Based in Saigon.</span>
          </span>
        </span>
      </h1>
    </section>
  )
}
