import Reveal from './Reveal.jsx'
import Roll from './Roll.jsx'

// Every project, as a plain list.
export default function IndexPage({ items, onOpen, preview = false, instant = false, reduced }) {
  return (
    <main className="page page-index" data-page="index">
      <h1 className="page-label">Index</h1>
      <ul className="ix" aria-label="All projects">
        {items.map((p, i) => (
          <li key={p.slug}>
            <a
              href={`/work/${p.slug}`}
              tabIndex={preview ? -1 : 0}
              onClick={(e) => {
                e.preventDefault()
                if (!preview) onOpen(p.slug)
              }}
            >
              <Reveal className="ix-name" delay={instant ? 0 : 0.12 + i * 0.06}>
                <Roll>{p.name}</Roll>
              </Reveal>
              <Reveal className="ix-kind" delay={instant ? 0 : 0.2 + i * 0.06}>
                {p.kind}
              </Reveal>
              <Reveal className="ix-year" delay={instant ? 0 : 0.2 + i * 0.06}>
                {p.year}
              </Reveal>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
