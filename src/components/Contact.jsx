import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, T_PHASE } from '../motion.js'
import { profile } from '../data.js'
import Roll from './Roll.jsx'

export default function Contact({ api, reduced }) {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)

  useLayoutEffect(() => {
    const masks = root.current.querySelectorAll('[data-mask]')
    if (reduced) {
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      return
    }
    const tl = gsap.timeline()
    tl.fromTo(root.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: T_PHASE, ease: 'pageSpread' }, 0)
    tl.fromTo(masks, { yPercent: 110 }, { yPercent: 0, duration: T_PHASE, ease: 'pageSpread', stagger: 0.06 }, 0.25)
    api.current = {
      close: () =>
        new Promise((resolve) => {
          tl.kill()
          gsap.to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: T_PHASE * 0.7, ease: 'pageSpread', onComplete: resolve })
        }),
    }
    return () => {
      tl.kill()
      api.current = null
    }
  }, [])

  const copy = () => {
    try {
      navigator.clipboard.writeText(profile.email).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      })
    } catch {
      /* the address stays visible and selectable */
    }
  }

  return (
    <div className="contact" ref={root} role="dialog" aria-modal="true" aria-label="Contact">
      <h2 className="contact-title">
        <span className="mask gs">
          <span className="mask-in" data-mask>
            Say hello
          </span>
        </span>
      </h2>
      <div className="contact-lines">
        <span className="mask gs">
          <span className="mask-in" data-mask>
            <button type="button" className="contact-mail" onClick={copy}>
              {copied ? 'Copied to clipboard' : <Roll>{profile.email}</Roll>}
            </button>
          </span>
        </span>
        <span className="mask gs">
          <span className="mask-in" data-mask>
            <a href={`tel:${profile.tel}`}><Roll>{profile.phone}</Roll></a>
          </span>
        </span>
        <span className="mask gs">
          <span className="mask-in" data-mask>
            {profile.city}
          </span>
        </span>
      </div>
    </div>
  )
}
