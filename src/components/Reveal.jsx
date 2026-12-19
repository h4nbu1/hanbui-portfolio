import { createContext, useContext, useEffect, useRef } from 'react'

export const RevealCtx = createContext({})

// Masked reveal: the text sits below a clip and rises into it when it comes into view.
// `root` is the scrolling element (null = the window). `when` holds it back until true.
export default function Reveal({ as: Tag = 'span', root: rootProp, delay = 0, when: whenProp, className = '', children, ...rest }) {
  const ctx = useContext(RevealCtx)
  const root = rootProp ?? ctx.root
  const when = whenProp ?? ctx.when ?? true
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !when) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { root: root?.current ?? null, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [when, root])
  return (
    <Tag ref={ref} className={`mask ${className}`} style={{ '--d': `${delay}s` }} {...rest}>
      <span className="mask-in" data-mask>
        {children}
      </span>
    </Tag>
  )
}
