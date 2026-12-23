import { useLayoutEffect, useRef } from 'react'
import { small } from '../asset.js'
import { profile, bySlug } from '../data.js'
import { gsap, T_PHASE } from '../motion.js'

// Three equal tiles, one per page, the same size as the cards in Work. Each opens from the bottom,
// staggered, on the page-spread curve.
const VIEWS = ['home', 'index', 'about']
const LABEL = { home: 'Home', index: 'Index', about: 'About' }

import Roll from './Roll.jsx'

export default function Menu({ base, items, api, onClose, onPick, reduced }) {
  const root = useRef(null)
  const tiles = useRef([])

  useLayoutEffect(() => {
    const el = tiles.current
    const frames = el.map((t) => t.querySelector('.menu-frame'))
    const imgs = el.map((t) => t.querySelector('img')).filter(Boolean)
    if (reduced) {
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      return
    }
    const tl = gsap.timeline()
    tl.fromTo(frames, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: T_PHASE, ease: 'pageSpread', stagger: 0.07 }, 0.05)
    tl.fromTo(imgs, { scale: 1.2 }, { scale: 1, duration: T_PHASE, ease: 'pageSpread', stagger: 0.07 }, 0.05)
    tl.fromTo(el.map((t) => t.querySelector('.menu-cap')), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', stagger: 0.07 }, 0.5)
    return () => tl.kill()
  }, [])

  useLayoutEffect(() => {
    api.current = {
      close: () =>
        new Promise((resolve) => {
          gsap.to(root.current, { opacity: 0, duration: reduced ? 0.2 : 0.4, ease: 'power2.out', onComplete: resolve })
        }),
    }
    return () => {
      api.current = null
    }
  }, [reduced])

  const pick = (e, v) => {
    e.preventDefault()
    if (v === base) return onClose()
    gsap.to(root.current, { opacity: 0, duration: reduced ? 0.2 : 0.4, ease: 'power2.out', onComplete: () => onPick(v) })
  }

  const pawfect = bySlug.pawfect.preview
  return (
    <div className="menu" ref={root} role="dialog" aria-modal="true" aria-label="Menu">
      <ul className="menu-grid">
        {VIEWS.map((v, n) => (
          <li key={v} ref={(e) => (tiles.current[n] = e)}>
            <a href={v === 'home' ? '/' : `/${v}`} onClick={(e) => pick(e, v)} aria-current={v === base ? 'page' : undefined}>
              <span className="menu-frame">
                {v === 'home' && <img src={small(pawfect.src)} alt="" draggable={false} style={{ objectPosition: pawfect.pos || '50% 50%' }} />}
                {v === 'about' && <img src={small(profile.photo.src)} alt="" draggable={false} />}
                {v === 'index' && (
                  <span className="menu-list" aria-hidden="true">
                    {items.map((p) => (
                      <span key={p.slug}>{p.name}</span>
                    ))}
                  </span>
                )}
              </span>
              <span className="menu-cap">
                <span><Roll>{LABEL[v]}</Roll></span>
                <span>{v === base ? 'You are here' : ''}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
