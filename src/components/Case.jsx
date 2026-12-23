import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { asset, small } from '../asset.js'
import { gsap, T_MORPH } from '../motion.js'
import Reveal, { RevealCtx } from './Reveal.jsx'
import Lines from './Lines.jsx'
import Roll from './Roll.jsx'
import LdCompare from './LdCompare.jsx'
import LdForm from './LdForm.jsx'
import LdPortfolio from './LdPortfolio.jsx'

// A temporary picture layer travels between the card and the hero. It is measured from the DOM
// and animated on top / left / width / height, as the reference does (readable/BiSWKqUp.js).
const makeLayer = (im, rect) => {
  const d = document.createElement('div')
  d.className = 'morph-layer'
  Object.assign(d.style, { top: rect.top + 'px', left: rect.left + 'px', width: rect.width + 'px', height: rect.height + 'px' })
  // the card's light copy is already loaded: it shows until the full picture arrives
  d.style.background = `url("${small(im.src)}") ${im.pos || '50% 50%'} / cover`
  const img = document.createElement('img')
  img.src = asset(im.src)
  img.alt = ''
  img.style.objectPosition = im.pos || '50% 50%'
  d.appendChild(img)
  document.body.appendChild(d)
  return d
}

const toRect = (layer, r, ease = 'h2wMorph') =>
  gsap.to(layer, { top: r.top, left: r.left, width: r.width, height: r.height, duration: T_MORPH, ease })

const pickCard = (slug) => {
  const vw = window.innerWidth
  let best = null
  let dist = Infinity
  document.querySelectorAll(`.work-item .work-img img[data-slug="${slug}"]`).forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.bottom < 0 || r.top > window.innerHeight) return
    const dd = Math.abs(r.top + r.height / 2 - window.innerHeight / 2)
    if (dd < dist) {
      dist = dd
      best = el
    }
  })
  return best
}

function Frame({ item, root, reduced }) {
  const ref = useRef(null)
  const ratio = item.w / item.h
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { root: root.current, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [root])
  return (
    <figure className="frame" ref={ref} data-tall={ratio < 0.66 || undefined} style={{ flexGrow: ratio, '--ratio': ratio, '--bg': item.bg || '#f9f9f9' }}>
      <div className="frame-clip">
        {item.video ? (
          <video src={asset(item.video)} poster={item.poster ? asset(item.poster) : undefined} width={item.w} height={item.h} controls playsInline preload="metadata" aria-label={item.alt} />
        ) : (
        <img src={asset(item.src)} width={item.w} height={item.h} alt={item.alt} loading="lazy" decoding="async" />
        )}
      </div>
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  )
}

function CaseInner({ p, next, onNext, morph, chain, api, reduced }) {
  const rootEl = useRef(null)
  const bg = useRef(null)
  const scroller = useRef(null)
  const content = useRef(null)
  const heroEl = useRef(null)
  const body = useRef(null)
  const layer = useRef(null)
  const [go, setGo] = useState(false)

  const hero = p.hero || p.preview
  const ratio = hero ? Math.min(1.9, Math.max(0.55, hero.w / hero.h)) : 1.6
  const bleed = !!p.seam
  const media = p.media.filter((b, i) => !(i === 0 && b.items.length === 1 && hero && b.items[0].src === hero.src))

  useLayoutEffect(() => {
    const from = morph.current && morph.current.slug === p.slug ? morph.current : null
    morph.current = null
    const heroNode = heroEl.current
    let delay = 0.35

    if (!chain) gsap.fromTo(bg.current, { opacity: 0 }, { opacity: 1, duration: reduced ? 0.2 : 0.3, ease: 'power2.out' })
    else gsap.set(bg.current, { opacity: 1 })

    if (!reduced) {
      gsap.set(content.current, { autoAlpha: 0 })
      gsap.to(content.current, { autoAlpha: 1, duration: 0.35, delay: chain ? 0.1 : 0.18, ease: 'power1.out' })
    }
    if (from && hero && heroNode && !reduced) {
      heroNode.style.visibility = 'hidden'
      const to = heroNode.getBoundingClientRect()
      layer.current = makeLayer(hero, from.rect)
      toRect(layer.current, to).eventCallback('onComplete', () => {
        heroNode.style.visibility = ''
        layer.current?.remove()
        layer.current = null
      })
      delay = 0.45
    } else if (heroNode) {
      heroNode.classList.add('hero-clip')
    }
    // white first, then the text on the left, then the picture on the right
    const t = setTimeout(() => setGo(true), (from ? delay : 0.25) * 1000)
    const t2 = setTimeout(() => heroNode && heroNode.classList.add('in'), (from ? delay : 0.45) * 1000)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
      layer.current?.remove()
      layer.current = null
    }
  }, [])

  // smooth scrolling inside the case, with the reference's default feel
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ wrapper: scroller.current, content: content.current })
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reduced])

  useEffect(() => {
    body.current?.focus({ preventScroll: true })
  }, [])

  // closing: the picture flies back to its card when that card is on screen, otherwise a plain fade
  useEffect(() => {
    api.current = {
      exit: () =>
        new Promise((resolve) => {
          const heroNode = heroEl.current
          const card = hero ? pickCard(p.slug) : null
          const hr = heroNode?.getBoundingClientRect()
          const seen = hr && hr.bottom > 0 && hr.top < window.innerHeight
          if (false && !reduced && card && seen) {
            heroNode.style.visibility = 'hidden'
            layer.current?.remove()
            layer.current = makeLayer(hero, hr)
            gsap.to(content.current, { autoAlpha: 0, duration: 0.5, ease: 'power2.out' })
            gsap.to(bg.current, { opacity: 0, duration: T_MORPH * 0.8, ease: 'power1.inOut' })
            toRect(layer.current, card.getBoundingClientRect()).eventCallback('onComplete', resolve)
          } else {
            if (reduced) gsap.to(rootEl.current, { opacity: 0, duration: 0.2, onComplete: resolve })
            else {
              gsap.to(content.current, { autoAlpha: 0, duration: 0.35, ease: 'power2.out' })
              gsap.to(rootEl.current, { opacity: 0, duration: 0.45, delay: 0.3, ease: 'power2.inOut', onComplete: resolve })
            }
          }
        }),
    }
    return () => {
      api.current = null
    }
  }, [p.slug, hero, reduced])

  const textOnly = !hero && media.length === 0 && !p.plates

  const text = (
    <>
      <p className="lede">
        <Lines as="span" className="block" delay={0.1}>
          {p.lede}
        </Lines>
      </p>
      {p.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((t, i) => (
            <p key={i}>
              <Lines as="span" className="block" delay={0.05 * (i + 1)} stagger={0.05}>
                {t}
              </Lines>
            </p>
          ))}
        </section>
      ))}
    </>
  )

  return (
    <RevealCtx.Provider value={{ root: scroller, when: go }}>
    <div className="case" ref={rootEl} role="dialog" aria-modal="true" aria-label={`${p.name}, case study`}>
      <div className="case-bg" ref={bg} />
      <div className="case-scroll" ref={scroller}>
        <div ref={content}>
          <article className="case-body" ref={body} tabIndex={-1} data-text-only={textOnly || undefined} data-board={p.board || undefined}>
            {p.board ? (
              <div className="bd">
                <header className="bd-head">
                  <h1><Reveal delay={0}>{p.name}</Reveal></h1>
                  <p><Reveal className="block" delay={0.08}>{p.kind}</Reveal></p>
                  <p>{p.role !== p.kind && <Reveal className="block" delay={0.14}>{p.role}</Reveal>}</p>
                  <p><Reveal className="block" delay={0.2}>{p.year}</Reveal></p>
                </header>
                <div className="bd-row"><Frame item={p.opener} root={scroller} reduced={reduced} /></div>
                <div className="bd-text">
                  <p>{p.lede}</p>
                  {p.sections.map((s) => (
                    <section key={s.h}>
                      <h2>{s.h}</h2>
                      {s.p.map((t, i) => <p key={i}>{t}</p>)}
                    </section>
                  ))}
                  {p.link && (
                    <a className="case-cta" href={p.link.href} target="_blank" rel="noreferrer noopener">
                      {p.link.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                {media.map((b, i) => (
                  <section key={i} className="bd-set">
                    {b.title && (
                      <div className="bd-point">
                        <h2>{b.title}</h2>
                        <p>{b.text}</p>
                      </div>
                    )}
                    <div className={b.layout === 'page' ? 'bd-page' : 'bd-row'} data-n={b.items.length} data-wide={(b.items.length === 2 && b.items.every((it) => it.w / it.h > 1.2)) || undefined}>
                      {b.items.map((it, j) => (
                        <Frame key={j} item={it} root={scroller} reduced={reduced} />
                      ))}
                    </div>
                    {b.label && <p className="bd-label">{b.label}</p>}
                  </section>
                ))}
              </div>
            ) : (
            <div className="case-grid" data-layout={p.layout || undefined} data-seam={p.seam || undefined}>
              <aside className="case-side">
                <h1 className="case-title">
                  <Reveal delay={0}>{p.name}</Reveal>
                </h1>
                <dl className="case-meta">
                  <div>
                    <dt>Type</dt>
                    <dd>
                      <Reveal className="block" delay={0.1}>
                        {p.kind}
                      </Reveal>
                    </dd>
                  </div>
                  {p.role !== p.kind && (
                    <div>
                      <dt>Role</dt>
                      <dd>
                        <Reveal className="block" delay={0.16}>
                          {p.role}
                        </Reveal>
                      </dd>
                    </div>
                  )}
                  {p.year && (
                    <div>
                      <dt>Year</dt>
                      <dd>
                        <Reveal className="block" delay={0.22}>
                          {p.year}
                        </Reveal>
                      </dd>
                    </div>
                  )}
                </dl>
                {!textOnly && <div className="case-text">{text}</div>}
                {p.link && (
                  <a className="case-cta" href={p.link.href} target="_blank" rel="noreferrer noopener">
                    <Reveal className="block" delay={0.34}>
                      {p.link.label}
                    </Reveal>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </aside>

              <div className="case-media">
                {textOnly && <div className="case-text case-text-big">{text}</div>}
                {p.plates && p.plates.map((pl, i) => (
                  <div key={i} className="hoi-plate" ref={i === 0 ? heroEl : undefined} style={{ '--sum': pl.reduce((a, it) => a + it.w / it.h, 0) }}>
                    {pl.map((it, j) => (
                      <Frame key={j} item={it} root={scroller} reduced={reduced} />
                    ))}
                  </div>
                ))}
                {hero && !p.plates && !bleed && (
                  <div className="case-hero" ref={heroEl} data-wide={p.slug === 'localizedirect' || undefined} data-fit={p.fit || undefined} style={p.slug === 'localizedirect' ? undefined : p.fit ? { '--ratio': ratio, aspectRatio: ratio, width: `min(100%, ${(82 * ratio).toFixed(1)}svh)`, margin: '0 auto' } : { '--ratio': ratio, aspectRatio: ratio }}>
                    {p.slug === 'localizedirect' ? <LdCompare reduced={reduced} /> : <img src={asset(hero.src)} width={hero.w} height={hero.h} alt={p.name} />}
                  </div>
                )}
                {p.slug === 'localizedirect' && <LdPortfolio reduced={reduced} />}
                {p.slug === 'localizedirect' && <LdForm reduced={reduced} />}
                {media.map((b, i) => (
                    <div key={i} className="media-set">
                      <div className={`media media-${b.layout}${b.pad ? ' media-pad' : ''}`}>
                        {b.items.map((it, j) => (
                          <Frame key={j} item={it} root={scroller} reduced={reduced} />
                        ))}
                      </div>
                    </div>
                ))}
              </div>
            </div>
            )}

            <a
              className="case-next"
              href={`/work/${next.slug}`}
              onClick={(e) => {
                e.preventDefault()
                onNext(next.slug)
              }}
            >
              <span>Next project</span>
              <span className="case-next-name"><Roll>{next.name}</Roll></span>
            </a>
          </article>
        </div>
      </div>
    </div>
    </RevealCtx.Provider>
  )
}

// The page goes white at once with nothing heavy to do (that frame is the click), and the case itself is built
// two frames later, so mounting its text and pictures never lands on the frame the person is watching.
export default function Case(props) {
  const [ready, setReady] = useState(!!props.chain)
  const [cover, setCover] = useState(!props.chain)
  useEffect(() => {
    if (ready) return
    let a = requestAnimationFrame(() => {
      a = requestAnimationFrame(() => setReady(true))
    })
    return () => cancelAnimationFrame(a)
  }, [ready])
  useEffect(() => {
    if (!ready || !cover) return
    const t = setTimeout(() => setCover(false), 700)
    return () => clearTimeout(t)
  }, [ready, cover])
  return (
    <>
      {cover && <div className="case-cover" aria-hidden="true" />}
      {ready && <CaseInner {...props} />}
    </>
  )
}
