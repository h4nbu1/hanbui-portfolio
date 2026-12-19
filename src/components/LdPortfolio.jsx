import { useEffect, useRef } from 'react'
import { asset } from '../asset.js'
import { gsap } from '../motion.js'

// Portfolio, old vs new, no words. The pointer is the user, a small ring is the time it costs.
//  old: a very long home page, scrolled in tired steps down to a small footer link; the click opens nothing,
//       a PDF is downloaded and has to be read as 16 dense pages
//  new: one click on Portfolio in the menu, the clients are all there, one click on a story opens its page
const OLD = { src: '/work/localizedirect/pf-old.jpg', w: 2200, h: 6882 }
const NEW = { src: '/work/localizedirect/pf-new.jpg', w: 2200, h: 9746 }
const CASE = { src: '/work/localizedirect/pf-case.jpg', w: 2200, h: 6509 }
const PDF = { src: '/work/localizedirect/pf-pdf.jpg', w: 910, h: 21340 }
const LINK = [0.692, 0.9348] // "Case Studies" in the old footer, as a share of the page width / height
const NAV = [0.592, 0.0444] // "Portfolio" in the new menu (y as a share of the width)
const BTN = [0.699, 2.2956] // "Read the story" under Outward (y as a share of the width)
const STORIES = 1.75 // where the success stories start, as a share of the width
const CASE_TO = 0.5 // how far the story page is scrolled at the end, as a share of the width
const PDF_W = 0.46 // the PDF page column, as a share of the viewer width
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export default function LdPortfolio({ reduced }) {
  const root = useRef(null)

  useEffect(() => {
    if (reduced) return
    const st = root.current.querySelector('.ldp-stage')
    const q = (s) => st.querySelector(s)
    const cam = q('.ldp-cam')
    const curEl = q('.ldf-cur')
    const curSvg = curEl.querySelector('svg')
    const ripple = q('.ldf-ripple')
    const imgO = q('.ldp-old .ldp-home')
    const imgP = q('.ldp-pdf img')
    const imgN = q('.ldp-new .ldp-list')
    const imgC = q('.ldp-new .ldp-story')
    const thumb = q('.ldp-thumb')
    const tarc = q('.ldp-tarc')
    let tl = null
    let on = false
    let io = null
    let ro = null
    let timer = 0

    const build = () => {
      if (tl) tl.kill()
      const W = st.clientWidth, H = st.clientHeight
      const sr = st.getBoundingClientRect()
      const k = W / sr.width
      gsap.set([cam, q('.ldp-old'), q('.ldp-new')], { clearProps: 'all' })
      const rect = (el) => {
        const r = el.getBoundingClientRect()
        return { l: (r.left - sr.left) * k, t: (r.top - sr.top) * k, w: r.width * k, h: r.height * k }
      }
      const vo = rect(q('.ldp-old .ldp-view'))
      const vn = rect(q('.ldp-new .ldp-view'))
      const dl = rect(q('.ldp-dl'))
      const oldH = vo.w * (OLD.h / OLD.w)
      const maxO = oldH - vo.h
      const maxN = Math.min(STORIES * vn.w, vn.w * (NEW.h / NEW.w) - vn.h)
      const maxC = Math.min(CASE_TO * vn.w, vn.w * (CASE.h / CASE.w) - vn.h)
      const pdfH = vo.w * PDF_W * (PDF.h / PDF.w)
      const maxP = pdfH - vo.h
      const link = { x: vo.l + LINK[0] * vo.w, y: vo.t + LINK[1] * oldH - maxO }
      const nav = { x: vn.l + NAV[0] * vn.w, y: vn.t + NAV[1] * vn.w }
      const btn = { x: vn.l + BTN[0] * vn.w, y: vn.t + BTN[1] * vn.w - maxN }
      const thumbH = clamp(vo.h / oldH, 0.04, 1)
      thumb.style.height = `${thumbH * 100}%`
      void dl

      const cur = { x: W * 1.06, y: H * 0.5, s: 1 }
      const camS = { z: 1, fx: W / 2, fy: H / 2 }
      const sc = { o: 0, p: 0, n: 0, c: 0, t: 0 }
      const C = 2 * Math.PI * 13
      const render = () => {
        const z = camS.z
        const tx = clamp(W / 2 - camS.fx * z, W - W * z, 0)
        const ty = clamp(H / 2 - camS.fy * z, H - H * z, 0)
        cam.style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) scale(${z.toFixed(4)})`
        curEl.style.transform = `translate3d(${cur.x.toFixed(2)}px,${cur.y.toFixed(2)}px,0) scale(${(1 / z).toFixed(4)})`
        curSvg.style.transform = `scale(${cur.s.toFixed(3)})`
        imgO.style.transform = `translate3d(0,${(-sc.o * maxO).toFixed(2)}px,0)`
        imgP.style.transform = `translate3d(0,${(-sc.p * maxP).toFixed(2)}px,0)`
        imgN.style.transform = `translate3d(0,${(-sc.n * maxN).toFixed(2)}px,0)`
        imgC.style.transform = `translate3d(0,${(-sc.c * maxC).toFixed(2)}px,0)`
        thumb.style.transform = `translate3d(0,${(sc.o * (1 / thumbH - 1) * 100).toFixed(2)}%,0)`
        tarc.style.strokeDashoffset = (C * (1 - sc.t)).toFixed(2)
      }
      const tick = () => { if (on) render() }
      build.tick && gsap.ticker.remove(build.tick)
      gsap.ticker.add(tick)
      build.tick = tick

      tl = gsap.timeline({ paused: !on, repeat: -1, repeatDelay: 0.4 })
      const OFF = W * 1.08
      tl.set(q('.ldp-old'), { autoAlpha: 0, y: 16, opacity: 0 }, 0)
      tl.set(q('.ldp-new'), { autoAlpha: 0, y: 0, scale: 0.97 }, 0)
      tl.set([q('.ldp-rail'), q('.ldp-dl'), q('.ldp-bubble'), q('.ldp-pdf'), imgC, q('.ldp-clock')], { autoAlpha: 0 }, 0)
      tl.set(q('.ldp-mask'), { autoAlpha: 1 }, 0)
      tl.set(imgN, { autoAlpha: 1 }, 0)
      tl.set(q('.ldp-bubble'), { y: -10, scale: 0.96 }, 0)
      tl.set(q('.ldp-dl'), { scale: 0.6 }, 0)
      tl.set(q('.ldp-arc'), { strokeDasharray: 31.4, strokeDashoffset: 31.4 }, 0)
      tl.set(ripple, { autoAlpha: 0 }, 0)
      tl.set(curEl, { autoAlpha: 0 }, 0)
      tl.set(cur, { x: OFF, y: vo.t + vo.h * 0.55, s: 1 }, 0)
      tl.set(camS, { z: 1, fx: W / 2, fy: H / 2 }, 0)
      tl.set(sc, { o: 0, p: 0, n: 0, c: 0, t: 0 }, 0)

      const move = (at, to, dur, ease = 'power2.inOut') => tl.to(cur, { x: to.x, y: to.y, duration: dur, ease }, at)
      const click = (at, to, z) => {
        tl.to(cur, { s: 0.87, duration: 0.09, ease: 'power2.out' }, at)
        tl.set(ripple, { x: to.x, y: to.y, scale: 0.3 / z, autoAlpha: 0.45 }, at)
        tl.to(ripple, { scale: 1.5 / z, autoAlpha: 0, duration: 0.5, ease: 'power2.out' }, at)
        tl.to(cur, { s: 1, duration: 0.18, ease: 'back.out(2.2)' }, at + 0.1)
      }

      // 1. the old home page: a long way down, in tired steps, the ring fills
      tl.to(q('.ldp-old'), { autoAlpha: 1, opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.05)
      tl.to(q('.ldp-rail'), { autoAlpha: 1, duration: 0.4 }, 0.4)
      tl.to(q('.ldp-clock'), { autoAlpha: 1, duration: 0.4 }, 0.35)
      tl.set(curEl, { autoAlpha: 1 }, 0.6)
      move(0.6, { x: vo.l + vo.w * 0.6, y: vo.t + vo.h * 0.5 }, 0.6, 'power2.out')
      const steps = [0.34, 0.68, 1]
      steps.forEach((v, i) => {
        const at = 0.9 + i * 0.95
        tl.to(sc, { o: v, duration: 0.8, ease: 'power2.inOut' }, at)
        tl.to(cur, { y: vo.t + vo.h * (0.5 + (i % 2 ? 0.05 : -0.04)), duration: 0.7, ease: 'sine.inOut' }, at)
      })
      const footAt = 0.9 + steps.length * 0.95 // 3.75
      tl.to(sc, { t: 0.9, duration: footAt + 2.8, ease: 'none' }, 0.4)
      // 2. the footer: a quick look, then the small link
      const Z1 = footAt + 0.05
      const zO = clamp((0.34 * W) / (vo.w * 0.2), 1.6, 2.6)
      tl.to(camS, { z: zO, fx: link.x, fy: link.y, duration: 0.8, ease: 'power2.inOut' }, Z1)
      move(Z1, { x: link.x - vo.w * 0.28, y: link.y - vo.h * 0.05 }, 0.45, 'power2.out')
      move(Z1 + 0.5, { x: link.x + vo.w * 0.1, y: link.y + vo.h * 0.07 }, 0.4)
      move(Z1 + 0.95, link, 0.4, 'power2.out')
      const C1 = Z1 + 1.45
      click(C1, link, zO)
      // 3. nothing opens: a download starts, then a PDF has to be read page by page
      tl.to(camS, { z: 1, fx: W / 2, fy: H / 2, duration: 0.8, ease: 'power2.inOut' }, C1 + 0.35)
      tl.to(q('.ldp-dl'), { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, C1 + 0.5)
      tl.to(q('.ldp-arc'), { strokeDashoffset: 0, duration: 0.8, ease: 'power1.inOut' }, C1 + 0.6)
      tl.to(q('.ldp-bubble'), { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }, C1 + 1.4)
      const P = C1 + 2.3
      tl.to(q('.ldp-bubble'), { autoAlpha: 0, duration: 0.25 }, P)
      tl.to(q('.ldp-pdf'), { autoAlpha: 1, duration: 0.4, ease: 'sine.inOut' }, P + 0.05)
      tl.to(q('.ldp-rail'), { autoAlpha: 0, duration: 0.25 }, P)
      tl.to(sc, { p: 1, duration: 2.6, ease: 'power1.inOut' }, P + 0.5)
      tl.to(cur, { x: vo.l + vo.w * 0.72, y: vo.t + vo.h * 0.55, duration: 0.7, ease: 'power2.inOut' }, P + 0.05)
      // 4. dim, cut away
      const G = P + 3.3
      tl.to(curEl, { autoAlpha: 0, duration: 0.25 }, G - 0.15)
      tl.to(q('.ldp-old'), { opacity: 0.4, duration: 0.4, ease: 'sine.inOut' }, G)
      tl.to(q('.ldp-old, .ldp-clock'), { autoAlpha: 0, duration: 0.4, ease: 'sine.inOut' }, G + 0.5)
      tl.to(sc, { t: 0, duration: 0.4, ease: 'sine.inOut' }, G + 0.5)

      // 5. the new page: one click on Portfolio, everything is there
      const X = G + 1.0
      tl.to(q('.ldp-new'), { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, X)
      tl.to(q('.ldp-clock'), { autoAlpha: 1, duration: 0.3 }, X + 0.2)
      const zN = clamp((0.4 * W) / (vn.w * 0.34), 1.5, 2.2)
      tl.set(cur, { x: OFF, y: nav.y }, X + 0.3)
      tl.set(curEl, { autoAlpha: 1 }, X + 0.3)
      tl.to(camS, { z: zN, fx: nav.x, fy: nav.y + vn.h * 0.12, duration: 0.6, ease: 'power2.inOut' }, X + 0.3)
      move(X + 0.35, nav, 0.55, 'power2.out')
      const C2 = X + 1.0
      click(C2, nav, zN)
      tl.to(q('.ldp-mask'), { autoAlpha: 0, duration: 0.4, ease: 'sine.inOut' }, C2 + 0.1)
      tl.to(camS, { z: 1, fx: W / 2, fy: H / 2, duration: 0.8, ease: 'power2.inOut' }, C2 + 0.4)
      tl.to(sc, { n: 1, duration: 1.4, ease: 'power2.inOut' }, C2 + 0.5)
      move(C2 + 0.55, btn, 1.4, 'power2.inOut')
      // 6. one click on a story, its page opens
      const zB = clamp((0.34 * W) / (vn.w * 0.3), 1.3, 1.8)
      tl.to(camS, { z: zB, fx: btn.x, fy: btn.y, duration: 0.65, ease: 'power2.inOut' }, C2 + 1.75)
      const C3 = C2 + 2.5
      click(C3, btn, zB)
      tl.to(imgC, { autoAlpha: 1, duration: 0.45, ease: 'sine.inOut' }, C3 + 0.15)
      tl.to(imgN, { autoAlpha: 0, duration: 0.45, ease: 'sine.inOut' }, C3 + 0.3)
      tl.to(camS, { z: 1, fx: W / 2, fy: H / 2, duration: 0.8, ease: 'power2.inOut' }, C3 + 0.3)
      tl.to(sc, { c: 1, duration: 1.5, ease: 'power2.inOut' }, C3 + 0.8)
      tl.to(cur, { x: vn.l + vn.w * 0.5, y: vn.t + vn.h * 0.6, duration: 0.9, ease: 'power2.inOut' }, C3 + 0.7)
      tl.to(sc, { t: 0.18, duration: C3 + 2.4 - (X + 0.2), ease: 'none' }, X + 0.2)
      const E = C3 + 2.4
      tl.to(curEl, { autoAlpha: 0, duration: 0.3 }, E)
      const out = E + 1.2
      tl.to(q('.ldp-new, .ldp-clock'), { autoAlpha: 0, duration: 0.4, ease: 'sine.in' }, out)
      tl.to({}, { duration: 0.1 }, out + 0.4)
      render()
    }

    build()
    io = new IntersectionObserver(
      ([e]) => {
        on = e.isIntersecting
        tl && tl.paused(!on)
      },
      { threshold: 0.4 },
    )
    io.observe(st)
    ro = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(build, 200)
    })
    ro.observe(st)
    return () => {
      clearTimeout(timer)
      io.disconnect()
      ro.disconnect()
      tl && tl.kill()
      build.tick && gsap.ticker.remove(build.tick)
    }
  }, [reduced])

  const chrome = (dl) => (
    <div className="ldp-chrome">
      <i /><i /><i />
      <span className="ldp-url" />
      {dl && (
        <span className="ldp-dl">
          <svg viewBox="0 0 20 20" width="100%" aria-hidden="true">
            <circle cx="10" cy="10" r="8.6" fill="#fff" stroke="rgba(11,42,60,.14)" strokeWidth="1.6" />
            <circle className="ldp-arc" cx="10" cy="10" r="5" fill="none" stroke="#2e9aa6" strokeWidth="1.8" strokeLinecap="round" transform="rotate(-90 10 10)" />
            <path d="M10 6.2v5.6M7.6 9.6L10 12l2.4-2.4" fill="none" stroke="#0b2a3c" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </div>
  )
  return (
    <div className="ldp" ref={root} role="img" aria-label="Animation: on the old site a pointer scrolls a very long home page to a small Case Studies link in the footer, and clicking it only downloads a PDF of 16 dense pages. On the new site one click on Portfolio in the menu shows the clients at once, and one more click on a story opens its page.">
      <div className="ldp-stage">
        <div className="ldp-cam">
          {reduced ? (
            <div className="ldp-layer">
              <div className="ldp-frame ldp-new" style={{ opacity: 1, visibility: 'visible' }}>
                {chrome(false)}
                <div className="ldp-view"><img src={asset(NEW.src)} width={NEW.w} height={NEW.h} alt="" draggable={false} /></div>
              </div>
            </div>
          ) : (
            <>
              <div className="ldp-layer">
                <div className="ldp-frame ldp-old">
                  {chrome(true)}
                  <div className="ldp-view">
                    <img className="ldp-home" src={asset(OLD.src)} width={OLD.w} height={OLD.h} alt="" draggable={false} />
                    <span className="ldp-rail"><span className="ldp-thumb" /></span>
                    <span className="ldp-pdf"><img src={asset(PDF.src)} width={PDF.w} height={PDF.h} alt="" draggable={false} /></span>
                  </div>
                  <span className="ldp-bubble"><img src={asset('/work/localizedirect/pf-cover.jpg')} width="1076" height="1521" alt="" draggable={false} /></span>
                </div>
              </div>
              <div className="ldp-layer">
                <div className="ldp-frame ldp-new">
                  {chrome(false)}
                  <div className="ldp-view">
                    <img className="ldp-list" src={asset(NEW.src)} width={NEW.w} height={NEW.h} alt="" draggable={false} />
                    <img className="ldp-story" src={asset(CASE.src)} width={CASE.w} height={CASE.h} alt="" draggable={false} />
                    <span className="ldp-mask" />
                  </div>
                </div>
              </div>
              <span className="ldf-ripple" aria-hidden="true" />
              <span className="ldf-cur" aria-hidden="true">
                <svg viewBox="0 0 14 21" width="16" height="24">
                  <path d="M1.1 1.1v15.6l3.7-3.5 2.6 5.9 2.3-1-2.6-5.8h5.1z" fill="#111" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
                </svg>
              </span>
            </>
          )}
        </div>
        {!reduced && (
          <div className="ldp-clock" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="100%">
              <circle cx="16" cy="16" r="13" fill="#fff" stroke="rgba(11,42,60,.12)" strokeWidth="3" />
              <circle className="ldp-tarc" cx="16" cy="16" r="13" fill="none" stroke="#0b2a3c" strokeWidth="3" strokeLinecap="round" strokeDasharray="81.68" strokeDashoffset="81.68" transform="rotate(-90 16 16)" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}
