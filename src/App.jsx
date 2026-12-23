import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { bySlug } from './data.js'
import { useMedia, useRoute } from './hooks.js'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import { intro } from './intro.js'
import { scroll } from './scroll.js'
import IndexPage from './components/IndexPage.jsx'
import AboutPage from './components/AboutPage.jsx'
import Case from './components/Case.jsx'
import Menu from './components/Menu.jsx'
import Contact from './components/Contact.jsx'

const WITH_PICTURE = ['localizedirect', 'controla', 'pawfect', 'the-con-dao', 'rota', 'laman', 'meo-moc', 'hoi', 'dermarium', 'nutifood-growplus', 'vinamilk-green-farm', 'closeup-white-now', 'halopet', 'fnb-archive', 'boi', 'yi-fat-tea', 'illustration', 'imapp-cho'].map((s) => bySlug[s])
const OTHERS = [].map((s) => bySlug[s])
const ALL = [...WITH_PICTURE, ...OTHERS]
const URL_OF = { home: '/', index: '/index', about: '/about' }

export default function App() {
  const { view, slug, go } = useRoute()
  const reduced = useMedia('(prefers-reduced-motion: reduce)', false)
  const mobile = useMedia('(max-width: 700px)', false)
  if (slug && !intro.done) intro.done = true // a direct link to a case skips the opening
  const [base, setBase] = useState(view)
  const [menu, setMenu] = useState(false)
  const [contact, setContact] = useState(false)
  const [instant, setInstant] = useState(false)
  const morph = useRef(null)
  const chain = useRef(false)
  const caseApi = useRef(null)
  const menuApi = useRef(null)
  const contactApi = useRef(null)
  const busy = useRef(false)

  useEffect(() => {
    if (!slug) setBase(view)
  }, [view, slug])

  const project = slug ? bySlug[slug] : null
  const idx = project ? ALL.findIndex((p) => p.slug === slug) : -1
  const next = idx >= 0 ? ALL[(idx + 1) % ALL.length] : null

  const openCase = useCallback(
    (s, el) => {
      remember()
      morph.current = null // no picture flight: the page goes white first, then the text and the picture arrive
      chain.current = false
      go(`/work/${s}`)
    },
    [go],
  )
  const nextCase = useCallback(
    (s) => {
      morph.current = null
      chain.current = true
      go(`/work/${s}`, { replace: true })
    },
    [go],
  )

  const closeCase = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    await caseApi.current?.exit()
    busy.current = false
    if (window.history.state && window.history.state.app) window.history.back()
    else go(URL_OF[base], { replace: true })
  }, [go, base])

  const closeMenu = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    await menuApi.current?.close()
    busy.current = false
    setMenu(false)
  }, [])

  const closeContact = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    await contactApi.current?.close()
    busy.current = false
    setContact(false)
  }, [])

  const pick = (v) => {
    setInstant(true)
    if (slug) go(URL_OF[v], { replace: true })
    else go(URL_OF[v])
    setMenu(false)
    scroll.toTop()
  }

  useEffect(() => {
    if (instant) {
      const t = setTimeout(() => setInstant(false), 60)
      return () => clearTimeout(t)
    }
  }, [instant])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (contact) closeContact()
      else if (menu) closeMenu()
      else if (slug) closeCase()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [contact, menu, slug, closeContact, closeMenu, closeCase])

  // scroll locking while something sits on top of the page
  // once the layer is opaque the page underneath stops drawing (the WebGL hero is the heavy one)
  useEffect(() => {
    if (!(menu || contact || slug)) {
      scroll.covered = false
      return
    }
    const t = setTimeout(() => (scroll.covered = true), 450)
    return () => clearTimeout(t)
  }, [menu, contact, slug])

  useEffect(() => {
    if (menu || contact || slug) scroll.lock()
    else if (intro.done || base !== 'home') scroll.unlock()
  }, [menu, contact, slug, base])

  // the picture travelling to a case is hidden in the list until it comes back
  useLayoutEffect(() => {
    document.querySelectorAll('.work-img img').forEach((im) => {
      im.style.visibility = ''
    })
  }, [slug])

  // focus goes back where it came from when a layer closes
  const opener = useRef(null)
  const over0 = menu || contact || !!slug
  useEffect(() => {
    if (over0) return
    opener.current?.focus?.({ preventScroll: true })
    opener.current = null
  }, [over0])
  const remember = () => {
    if (!opener.current) opener.current = document.activeElement
  }

  useEffect(() => {
    document.title = project ? `${project.name}, Han Bui` : base === 'about' ? 'About, Han Bui' : base === 'index' ? 'Index, Han Bui' : 'Han Bui, UX/UI and Graphic Designer'
  }, [project, base])

  const render = (v, preview = false) => {
    const common = { reduced, preview, instant: preview || instant }
    if (v === 'index') return <IndexPage items={ALL} onOpen={openCase} {...common} />
    if (v === 'about') return <AboutPage {...common} />
    return <HomePage withPicture={WITH_PICTURE} others={OTHERS} onOpen={openCase} mobile={mobile} {...common} />
  }

  const over = menu || contact || slug
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => (e.preventDefault(), document.getElementById('main')?.focus())}>
        Skip to content
      </a>
      <Header
        closing={over}
        solid={slug && !menu && !contact}
        onHome={(e) => {
          e.preventDefault()
          setMenu(false)
          setContact(false)
          go('/')
          scroll.toTop()
        }}
        onMenu={() => (remember(), setMenu(true))}
        onContact={() => (contact ? closeContact() : (remember(), setContact(true)))}
        onClose={() => (contact ? closeContact() : menu ? closeMenu() : closeCase())}
      />

      <div id="main" tabIndex={-1} className="stage" key={base} inert={over || undefined}>
        {render(base)}
      </div>

      {project && <Case key={project.slug} p={project} next={next} onNext={nextCase} morph={morph} chain={chain.current} api={caseApi} reduced={reduced} />}
      {menu && <Menu base={base} items={ALL} api={menuApi} onClose={closeMenu} onPick={pick} reduced={reduced} />}
      {contact && <Contact api={contactApi} reduced={reduced} />}
    </>
  )
}
