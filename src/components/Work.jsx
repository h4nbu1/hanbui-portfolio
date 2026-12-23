import { useEffect, useRef } from 'react'
import { asset, small } from '../asset.js'
import { gsap } from '../motion.js'
import { scroll } from '../scroll.js'
import Roll from './Roll.jsx'
import { bySlug } from '../data.js'

// Work: a gallery that stays where it is and glides sideways, and loops (after the last project comes the first).
// Motion follows the Brandon Yasin reference (readable/BiSWKqUp.js, function ve):
//   position follows its target with factor .06 per frame (normalised to 60fps),
//   the wheel adds its larger axis x 2, dragging moves it 1:1 and on release adds -velocity * .3,
//   every card scales by 1 - min(100, |speed|) * .002 and the scale follows with factor .06.
// It is the last section of the home page. The wheel belongs to the gallery only when the page is at its end;
// a wheel turn upwards while the first project is at rest hands the wheel back to the page.
const WHEEL = 2
const FOLLOW = 0.06
const DRAG_MIN = 6
// the first pictures of a case are fetched and decoded when a card is hovered or pressed, so opening it has nothing left to wait for
const warmed = new Set()
const warm = (slug) => {
  if (warmed.has(slug)) return
  warmed.add(slug)
  const p = bySlug[slug]
  if (!p) return
  const first = p.opener ? [p.opener] : [p.hero || p.preview, ...(p.plates ? p.plates[0] : p.media[0]?.items || [])]
  first.filter((it) => it?.src).slice(0, 3).forEach((it) => {
    const im = new Image()
    im.decoding = 'async'
    im.src = asset(it.src)
    im.decode?.().catch(() => {})
  })
}
// a card is min(28vw, 72vw on phones) wide and cuts the picture to 4:5, so the picture itself is wider than the card.
// Large sharp screens get the full file, others the light copy (at least 1000 x 1250).
const smallWidth = (im) => Math.round(im.w * Math.min(1, Math.max(1000 / im.w, 1250 / im.h)))
const cardSizes = (im) => {
  const k = Math.max(1, im.w / im.h / 0.8).toFixed(2)
  return `(max-width: 700px) calc(72vw * ${k}), (max-width: 1100px) calc(46vw * ${k}), calc(min(28vw, 80svh - 187px) * ${k})`
}
const wrap = (v, t) => ((v % t) + t) % t

export default function Work({ withPicture, others, onOpen, reduced, virtual }) {
  const sec = useRef(null)
  const stage = useRef(null)
  const track = useRef(null)
  const count = useRef(null)
  const loop = !reduced
  const list = [...withPicture, ...others]
  const open = useRef(onOpen)
  open.current = onOpen
  const last = useRef(0)
  const g = useRef({ pos: 0, target: 0, slot: 0, T: 0, speed: 0, idleAt: 0 })

  useEffect(() => {
    if (!loop) return
    const t = track.current
    const items = [...t.children]
    const n = items.length
    const S = g.current
    let s = 1
    let shown = -1
    let p0 = 0
    const measure = () => {
      p0 = parseFloat(getComputedStyle(t).paddingLeft) || 0
      const w = items[0].offsetWidth
      const gap = parseFloat(getComputedStyle(t).getPropertyValue('--rgap')) || 12
      S.slot = w + gap
      S.T = S.slot * n
    }
    measure()
    document.fonts?.ready.then(measure)
    const ro = new ResizeObserver(measure)
    ro.observe(stage.current)
    window.addEventListener('resize', measure)

    const tick = (_t, dtMs) => {
      if (scroll.covered) return
      const dt = Math.min(dtMs / 1000, 0.05)
      const a = 1 - Math.pow(1 - FOLLOW, 60 * dt)
      const before = S.pos
      S.pos = before + (S.target - before) * a
      if (Math.abs(S.target - S.pos) < 0.05) S.pos = S.target
      const speed = (S.pos - before) / Math.max(dt * 60, 0.001) // px per frame at 60fps
      S.speed = speed
      const ts = 1 - Math.min(100, Math.abs(speed)) * 0.002
      s += (ts - s) * a
      if (Math.abs(1 - s) < 0.0004) s = 1
      const { slot, T } = S
      for (let i = 0; i < n; i++) {
        const x = p0 + wrap(i * slot - S.pos + 1.5 * slot, T) - 1.5 * slot
        items[i].style.transform = `translate3d(${x.toFixed(2)}px,0,0) scale(${s.toFixed(4)})`
      }
      const idx = Math.round(wrap(S.pos, T) / slot) % n
      if (idx !== shown && count.current) {
        shown = idx
        count.current.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`
      }
    }
    gsap.ticker.add(tick)
    tick(0, 16)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [loop, list.length])

  // wheel and keys: only while the page is at its end
  useEffect(() => {
    if (!loop) return
    const S = g.current
    const atEnd = () => {
      if (virtual) return scroll.limit - scroll.target < 2 && scroll.limit - scroll.current < 40
      const el = document.scrollingElement
      return el.scrollTop + window.innerHeight >= el.scrollHeight - 4
    }
    const atFirst = () => {
      const r = wrap(S.target, S.T)
      return Math.min(r, S.T - r) < S.slot * 0.5 && Math.abs(S.target - S.pos) < S.slot * 0.5
    }
    let lastWheel = 0
    // returns true when the gallery takes the wheel
    const take = (e) => {
      if (!atEnd()) return false
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      let d = dx ? e.deltaX : e.deltaY
      if (e.deltaMode === 1) d *= 16
      else if (e.deltaMode === 2) d *= window.innerHeight
      const now = performance.now()
      const fresh = now - lastWheel > 180 // a new gesture, not the tail of the one that brought it here
      lastWheel = now
      if (!dx && d < 0 && fresh && atFirst()) {
        // rests on the first project, then the page takes the wheel
        const r = wrap(S.target, S.T)
        S.target += r < S.T / 2 ? -r : S.T - r
        return false
      }
      S.target += d * WHEEL
      return true
    }
    g.current.take = take
    if (virtual) scroll.wheelHook = take
    const onWheel = (e) => {
      if (e.ctrlKey || scroll.locked) return
      if (take(e)) e.preventDefault()
    }
    if (!virtual) window.addEventListener('wheel', onWheel, { passive: false })
    const onKey = (e) => {
      if (scroll.locked || !atEnd() || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target.closest?.('input, textarea, select')) return
      if (e.key === 'ArrowRight') S.target += S.slot
      else if (e.key === 'ArrowLeft') S.target -= S.slot
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      if (virtual && scroll.wheelHook === take) scroll.wheelHook = null
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [loop, virtual])

  // pointer: drag moves the gallery, a tap opens the card that was pressed even while it is still moving
  useEffect(() => {
    if (!loop) return
    const el = stage.current
    const S = g.current
    let d = null
    const openCard = (a) => {
      const now = performance.now()
      if (now - last.current < 250) return
      last.current = now
      const slug = a.getAttribute('data-slug')
      const img = a.querySelector('.work-img')
      open.current(slug, a.querySelector('img') ? img : undefined)
    }
    const over = (e) => {
      const a = e.target.closest?.('.rail-card > a')
      if (a) warm(a.getAttribute('data-slug'))
    }
    const down = (e) => {
      const a0 = e.target.closest?.('.rail-card > a')
      if (a0) warm(a0.getAttribute('data-slug'))
      if (e.button !== 0 && e.pointerType === 'mouse') return
      d = { x: e.clientX, y: e.clientY, t0: performance.now(), last: e.clientX, moved: false, card: e.target.closest?.('.rail-card > a'), s: [{ x: e.clientX, t: performance.now() }] }
    }
    const move = (e) => {
      if (!d) return
      if (!d.moved && Math.abs(e.clientX - d.x) > DRAG_MIN && Math.abs(e.clientX - d.x) > Math.abs(e.clientY - d.y)) {
        d.moved = true
        try {
          el.setPointerCapture(e.pointerId)
        } catch {}
        el.classList.add('dragging')
      }
      if (!d.moved) return
      S.target -= e.clientX - d.last
      d.last = e.clientX
      const now = performance.now()
      d.s.push({ x: e.clientX, t: now })
      while (d.s.length > 2 && now - d.s[0].t > 100) d.s.shift()
    }
    const up = (e) => {
      if (!d) return
      const was = d
      d = null
      el.classList.remove('dragging')
      // a short press with a small slip is still a tap, even while the rail is gliding
      const slip = Math.hypot(e.clientX - was.x, e.clientY - was.y)
      if (was.moved && slip < 14 && performance.now() - was.t0 < 350) was.moved = false
      if (!was.moved && !was.card) was.card = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.rail-card > a')
      if (was.moved) {
        const a = was.s[0]
        const b = was.s[was.s.length - 1]
        const vx = b.t > a.t ? ((b.x - a.x) / (b.t - a.t)) * 1000 : 0
        S.target += -vx * 0.3
      } else if (was.card) openCard(was.card)
    }
    const cancel = () => {
      d = null
      el.classList.remove('dragging')
    }
    el.addEventListener('pointerover', over)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', cancel)
    return () => {
      el.removeEventListener('pointerover', over)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', cancel)
    }
  }, [loop])

  // tabbing to a project brings it to the first place, the short way round
  const reveal = (i) => () => {
    if (!loop) return
    const S = g.current
    const want = i * S.slot
    let delta = wrap(want - S.target, S.T)
    if (delta > S.T / 2) delta -= S.T
    S.target += delta
  }

  return (
    <section className="work" ref={sec} aria-labelledby="work-h" data-loop={loop || undefined}>
      <div className="work-stage" ref={stage}>
        <div className="work-head">
          <h2 id="work-h">Selected work</h2>
          {loop && <span className="work-count" ref={count} aria-hidden="true" />}
        </div>
        <ul className="rail" ref={track}>
          {list.map((p, i) => {
            const im = p.preview
            return (
              <li key={p.slug} className="rail-card">
                <a
                  href={`/work/${p.slug}`}
                  data-slug={p.slug}
                  draggable={false}
                  onFocus={reveal(i)}
                  onClick={(e) => {
                    e.preventDefault()
                    // mouse and touch are handled on pointer up; this is the keyboard, or a click that pointer up missed
                    if (performance.now() - last.current < 600) return // pointer up already opened it
                    last.current = performance.now()
                    onOpen(p.slug, im ? e.currentTarget.querySelector('.work-img') : undefined)
                  }}
                >
                  <span className="work-img">
                    {im ? (
                      <img src={small(im.src)} srcSet={im.w > 1300 ? `${small(im.src)} ${smallWidth(im)}w, ${asset(im.src)} ${im.w}w` : undefined} sizes={cardSizes(im)} width={im.w} height={im.h} alt="" data-slug={p.slug} loading="lazy" decoding="async" draggable={false} style={{ objectPosition: im.pos || '50% 50%' }} />
                    ) : (
                      <span className="work-text">{p.lede}</span>
                    )}
                  </span>
                  <span className="work-cap">
                    <span><Roll>{p.name}</Roll></span>
                    <span><Roll>{p.kind}</Roll></span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
