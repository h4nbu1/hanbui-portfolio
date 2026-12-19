import { useCallback, useEffect, useState } from 'react'
import { bySlug } from './data.js'

export function useMedia(query, initial = true) {
  const get = () => (typeof window === 'undefined' ? initial : window.matchMedia(query).matches)
  const [match, setMatch] = useState(get)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

// Routes: /  (home)   /index   /about   /work/<slug>
const parseUrl = (url) => {
  const p = url.replace(/\/+$/, '') || '/'
  const m = p.match(/^\/work\/([^/]+)$/)
  if (m && bySlug[m[1]]) return { view: 'home', slug: m[1] }
  if (p === '/index') return { view: 'index', slug: null }
  if (p === '/about') return { view: 'about', slug: null }
  return { view: 'home', slug: null }
}

// The URL is the source of truth, so every case can be linked and Back works.
export function useRoute() {
  const [route, setRoute] = useState(() => parseUrl(window.location.pathname))

  useEffect(() => {
    const on = () => setRoute(parseUrl(window.location.pathname))
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])

  const go = useCallback((url, { replace = false } = {}) => {
    // inside a preview frame (the Claude app) the history API is left alone: the route lives in memory only
    let framed = false
    try {
      framed = window.self !== window.top
    } catch {
      framed = true
    }
    try {
      if (framed) {
        /* in memory */
      } else if (replace) window.history.replaceState({ app: true }, '', url)
      else window.history.pushState({ app: true }, '', url)
    } catch {
      /* sandboxed preview: keep state in memory only */
    }
    setRoute(parseUrl(url))
  }, [])

  return { ...route, go }
}
