import { useEffect, useRef } from 'react'
import { asset } from '../asset.js'
import { gsap } from '../motion.js'

// Order Online as a UI walkthrough, no words. The mouse pointer is the user, a camera follows it.
//  old form: 21 required inputs light up, the pointer fills them one after another, a clock keeps filling
//  new form: the same pointer is done in a few clicks, the clock hardly moves
// Method: one timeline, a camera that zooms in once and follows the pointer with a damped spring,
// a pointer that keeps its size under zoom, a press and a ripple on every click.
const OW = 2934, OH = 3733, NW = 2906, NH = 2042
// the 21 inputs of the old form, in 1195px page coordinates: x, y, w, h, kind
const OLD = [
  [95, 236, 208, 26, 'i'], [437, 236, 208, 26, 's'], [95, 321, 208, 33, 'i'], [437, 321, 208, 26, 's'], [95, 417, 208, 26, 's'], [437, 417, 208, 26, 's'],
  [95, 503, 208, 26, 's'], [437, 503, 208, 26, 's'], [95, 589, 208, 26, 's'], [437, 589, 208, 26, 's'], [95, 713, 208, 26, 'u'], [437, 713, 208, 26, 'u'],
  [95, 895, 208, 26, 's'], [437, 930, 208, 48, 'i'], [95, 1042, 208, 26, 's'], [437, 1042, 208, 26, 's'], [95, 1128, 208, 26, 's'], [437, 1143, 208, 26, 's'],
  [95, 1244, 208, 26, 's'], [437, 1244, 208, 26, 's'], [95, 1355, 208, 78, 'i'],
].sort((a, b) => a[1] - b[1] || a[0] - b[0])
const PW = 1195, PH = 1520 // old form page size those coordinates are measured on
const NPW = 1195, NPH = 840
// the new form: the title, three platforms, the button
const NEW = [
  [107, 260, 474, 36, 'type'],
  [107, 428, 40, 30, 'chip'],
  [151, 428, 44, 30, 'chip'],
  [271, 428, 56, 30, 'chip'],
  [107, 727, 162, 36, 'btn'],
]
const pct = (v, d) => `${(v / d) * 100}%`
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export default function LdForm({ reduced }) {
  const root = useRef(null)

  useEffect(() => {
    if (reduced) return
    const st = root.current.querySelector('.ldf-stage')
    const q = (s) => st.querySelector(s)
    const qa = (s) => [...st.querySelectorAll(s)]
    const cam = q('.ldf-cam')
    const curEl = q('.ldf-cur')
    const curSvg = curEl.querySelector('svg')
    const ripple = q('.ldf-ripple')
    const arc = q('.ldf-arc')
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
      const box = (els) => {
        let l = 1e9, t = 1e9, r = -1e9, b = -1e9
        els.forEach((e) => {
          const q2 = e.getBoundingClientRect()
          l = Math.min(l, q2.left); t = Math.min(t, q2.top); r = Math.max(r, q2.right); b = Math.max(b, q2.bottom)
        })
        return { x: ((l + r) / 2 - sr.left) * k, y: ((t + b) / 2 - sr.top) * k, w: (r - l) * k, h: (b - t) * k }
      }
      const pos = (el, fx = 0.4) => {
        const r = el.getBoundingClientRect()
        return { x: (r.left - sr.left + r.width * fx) * k, y: (r.top - sr.top + r.height * 0.55) * k }
      }
      gsap.set([cam, q('.ldf-old'), q('.ldf-new')], { clearProps: 'all' })
      const oldF = qa('.ldf-old .ldf-fill')
      const newF = qa('.ldf-new .ldf-fill')
      const oldP = oldF.map((e) => pos(e, 0.32))
      const newP = newF.map((e, i) => pos(e, NEW[i][4] === 'btn' ? 0.5 : NEW[i][4] === 'type' ? 0.25 : 0.5))
      // two fixed shots, no continuous follow: the first fields of the old form, then the whole new form
      const bo = box(oldF.slice(0, 3))
      const bn = box(newF)
      const zO = clamp((0.62 * W) / bo.w, 1.3, 2.2)
      const zN = clamp(Math.min((0.82 * W) / bn.w, (0.8 * H) / bn.h), 1.2, 1.7)
      const C = 2 * Math.PI * 13

      const cur = { x: W * 1.06, y: H * 0.5, s: 1 }
      const camS = { z: 1, fx: W / 2, fy: H / 2 }
      const render = () => {
        const z = camS.z
        const tx = clamp(W / 2 - camS.fx * z, W - W * z, 0)
        const ty = clamp(H / 2 - camS.fy * z, H - H * z, 0)
        cam.style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) scale(${z.toFixed(4)})`
        curEl.style.transform = `translate3d(${cur.x.toFixed(2)}px,${cur.y.toFixed(2)}px,0) scale(${(1 / z).toFixed(4)})`
        curSvg.style.transform = `scale(${cur.s.toFixed(3)})`
      }
      const tick = () => { if (on) render() }
      build.tick && gsap.ticker.remove(build.tick)
      gsap.ticker.add(tick)
      build.tick = tick

      tl = gsap.timeline({ paused: !on, repeat: -1, repeatDelay: 0.4 })
      const OFF = W * 1.08
      tl.set(qa('.ldf-fill .bg, .ldf-fill .tx'), { scaleX: 0 }, 0)
      tl.set(qa('.ldf-pend, .ldf-ring'), { autoAlpha: 0 }, 0)
      tl.set(q('.ldf-old'), { autoAlpha: 0, y: 16, scale: 1 }, 0)
      tl.set(q('.ldf-new'), { autoAlpha: 0, y: 0, scale: 0.97 }, 0)
      tl.set(q('.ldf-tick'), { scale: 0, autoAlpha: 0 }, 0)
      tl.set(q('.ldf-clock'), { autoAlpha: 0 }, 0)
      tl.set(arc, { strokeDasharray: C, strokeDashoffset: C }, 0)
      tl.set(ripple, { autoAlpha: 0 }, 0)
      tl.set(curEl, { autoAlpha: 0 }, 0)
      tl.set(cur, { x: OFF, y: oldP[0].y, s: 1 }, 0)
      tl.set(camS, { z: 1, fx: W / 2, fy: H / 2 }, 0)

      const move = (at, to, dur, ease = 'power2.inOut') => tl.to(cur, { x: to.x, y: to.y, duration: dur, ease }, at)
      const click = (at, to, z) => {
        tl.to(cur, { s: 0.87, duration: 0.09, ease: 'power2.out' }, at)
        tl.set(ripple, { x: to.x, y: to.y, scale: 0.3 / z, autoAlpha: 0.45 }, at)
        tl.to(ripple, { scale: 1.5 / z, autoAlpha: 0, duration: 0.5, ease: 'power2.out' }, at)
        tl.to(cur, { s: 1, duration: 0.18, ease: 'back.out(2.2)' }, at + 0.1)
      }
      const fillOld = (i, at) => {
        tl.to(qa('.ldf-old .ldf-ring')[i], { autoAlpha: 1, duration: 0.1 }, at)
        tl.to(oldF[i].querySelector('.bg'), { scaleX: 1, duration: 0.12 }, at + 0.02)
        tl.to(oldF[i].querySelector('.tx'), { scaleX: 1, duration: 0.3, ease: 'none' }, at + 0.1)
        tl.to(qa('.ldf-old .ldf-ring')[i], { autoAlpha: 0, duration: 0.3 }, at + 0.4)
      }

      // 1. the old form arrives, calm, whole
      tl.to(q('.ldf-old'), { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.1)
      tl.to(q('.ldf-clock'), { autoAlpha: 1, duration: 0.5 }, 0.6)
      // 2. one slow move in on the first fields, the pointer arrives
      const S1 = 1.2
      tl.set(curEl, { autoAlpha: 1 }, S1)
      tl.to(camS, { z: zO, fx: bo.x, fy: bo.y, duration: 1.1, ease: 'power2.inOut' }, S1)
      move(S1 + 0.1, oldP[0], 1.0, 'power2.out')
      let t = S1 + 1.25
      click(t, oldP[0], zO); fillOld(0, t)
      t += 0.8
      move(t - 0.2, oldP[1], 0.55); click(t + 0.4, oldP[1], zO); fillOld(1, t + 0.4)
      t += 1.25
      move(t - 0.3, oldP[2], 0.55); click(t + 0.3, oldP[2], zO); fillOld(2, t + 0.3)
      t += 1.1
      tl.to(arc, { strokeDashoffset: C * 0.62, duration: t - S1, ease: 'none' }, S1)
      // 3. pull back: the rest of the form is all still empty and required
      const P = t + 0.2
      tl.to(camS, { z: 1, fx: W / 2, fy: H / 2, duration: 1.3, ease: 'power2.inOut' }, P)
      tl.to(qa('.ldf-old .ldf-pend').slice(3), { autoAlpha: 1, duration: 0.3, stagger: 0.045, ease: 'sine.out' }, P + 0.5)
      // 4. the user gives up: the pointer drifts away, the form dims
      const G = P + 2.5
      tl.to(cur, { x: OFF, y: H * 0.55, duration: 1.0, ease: 'power2.in' }, G)
      tl.to(curEl, { autoAlpha: 0, duration: 0.3 }, G + 0.8)
      tl.to(q('.ldf-old'), { opacity: 0.45, duration: 0.8, ease: 'sine.inOut' }, G + 0.2)

      // 5. the new form, same pointer
      const X = G + 1.5
      tl.to(q('.ldf-old'), { autoAlpha: 0, scale: 0.97, duration: 0.6, ease: 'sine.inOut' }, X)
      tl.to(arc, { strokeDashoffset: C, duration: 0.6, ease: 'sine.inOut' }, X)
      tl.to(q('.ldf-new'), { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out' }, X + 0.3)
      let n = X + 1.0
      tl.set(cur, { x: OFF, y: newP[0].y }, n)
      tl.set(curEl, { autoAlpha: 1 }, n)
      tl.to(camS, { z: zN, fx: bn.x, fy: bn.y, duration: 0.9, ease: 'power2.inOut' }, n)
      const n0 = n
      newP.forEach((p, i) => {
        const kind = NEW[i][4]
        const d = i === 0 ? 0.75 : kind === 'btn' ? 0.4 : 0.26
        move(n + (i === 0 ? 0.1 : 0), p, d, i === 0 ? 'power2.out' : 'power2.inOut')
        n += d + (i === 0 ? 0.1 : 0)
        click(n, p, zN)
        const f = newF[i]
        if (kind === 'btn') {
          tl.to(f.querySelector('.bg'), { scaleX: 1, duration: 0.12 }, n)
        } else {
          tl.to(f.querySelector('.bg'), { scaleX: 1, duration: 0.14, ease: 'power2.out' }, n + 0.02)
          const tx = f.querySelector('.tx')
          if (tx) tl.to(tx, { scaleX: 1, duration: 0.55, ease: 'none' }, n + 0.1)
        }
        n += kind === 'type' ? 0.7 : 0.12
      })
      tl.to(arc, { strokeDashoffset: C * 0.9, duration: n - n0, ease: 'none' }, n0)
      tl.to(q('.ldf-tick'), { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(2.2)' }, n + 0.15)
      tl.to(curEl, { autoAlpha: 0, duration: 0.3 }, n + 0.6)
      tl.to(camS, { z: 1, fx: W / 2, fy: H / 2, duration: 1.0, ease: 'power2.inOut' }, n + 0.7)

      // 6. rest, then out
      const out = n + 2.4
      tl.to(qa('.ldf-new, .ldf-clock'), { autoAlpha: 0, duration: 0.5, ease: 'sine.in' }, out)
      tl.to({}, { duration: 0.1 }, out + 0.5)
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

  const fillStyle = (f, W, H) => ({ left: pct(f[0], W), top: pct(f[1], H), width: pct(f[2], W), height: pct(f[3], H) })
  return (
    <div className="ldf" ref={root} role="img" aria-label="Animation: a pointer fills a few fields of the long old Order Online form, sees how many are still required and gives up, then completes the new short form in a few quick clicks.">
      <div className="ldf-stage">
        <div className="ldf-cam">
          {reduced ? (
            <div className="ldf-layer">
              <div className="ldf-frame ldf-new" style={{ opacity: 1, visibility: 'visible' }}>
                <div className="ldf-chrome"><i /><i /><i /></div>
                <div className="ldf-view ldf-view-n">
                  <img src={asset('/work/localizedirect/form-new.jpg')} width={NW} height={NH} alt="" draggable={false} />
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="ldf-layer">
                <div className="ldf-frame ldf-old">
                  <div className="ldf-chrome"><i /><i /><i /></div>
                  <div className="ldf-view ldf-view-o">
                    <img src={asset('/work/localizedirect/form-old.jpg')} width={OW} height={OH} alt="" draggable={false} />
                    {OLD.map((f, i) => (
                      <span key={i} className={`ldf-fill k-${f[4]}`} style={fillStyle(f, PW, PH)}>
                        <span className="ldf-pend" />
                        <span className="bg" />
                        <span className="tx" style={{ right: `${28 + ((i * 17) % 40)}%` }} />
                        <span className="ldf-ring" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="ldf-layer">
                <div className="ldf-frame ldf-new">
                  <div className="ldf-chrome"><i /><i /><i /></div>
                  <div className="ldf-view ldf-view-n">
                    <img src={asset('/work/localizedirect/form-new.jpg')} width={NW} height={NH} alt="" draggable={false} />
                    {NEW.map((f, i) => (
                      <span key={i} className={`ldf-fill k-${f[4]}`} style={fillStyle(f, NPW, NPH)}>
                        <span className="bg" />
                        {f[4] === 'type' && <span className="tx" style={{ right: '40%' }} />}
                      </span>
                    ))}
                    <span className="ldf-tick">
                      <svg viewBox="0 0 44 44" width="100%" aria-hidden="true">
                        <circle cx="22" cy="22" r="22" fill="#2e9aa6" />
                        <path d="M13 23l6 6 12-13" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
              <span className="ldf-ripple" aria-hidden="true" />
              <span className="ldf-cur" aria-hidden="true">
                <svg viewBox="0 0 14 21" width="14" height="21">
                  <path d="M1.1 1.1v15.6l3.7-3.5 2.6 5.9 2.3-1-2.6-5.8h5.1z" fill="#111" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
                </svg>
              </span>
            </>
          )}
        </div>
        {!reduced && (
          <div className="ldf-clock" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="100%">
              <circle cx="16" cy="16" r="13" fill="#fff" stroke="rgba(11,42,60,.12)" strokeWidth="3" />
              <circle className="ldf-arc" cx="16" cy="16" r="13" fill="none" stroke="#0b2a3c" strokeWidth="3" strokeLinecap="round" transform="rotate(-90 16 16)" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}
