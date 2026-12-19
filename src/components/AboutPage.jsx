import { asset } from '../asset.js'
import { profile } from '../data.js'
import Reveal from './Reveal.jsx'

export default function AboutPage({ preview = false, instant = false, reduced }) {
  const d = (x) => (instant ? 0 : x)
  return (
    <main className="page page-about" data-page="about">
      <h1 className="page-label">About</h1>
      <div className="about-top">
        <p className="about-statement">
          <Reveal className="block" delay={d(0.12)}>
            I design everyday tech to feel simple and friendly. Mostly apps and websites, and I also work on graphic design and motion, so one idea can travel from interface to brand to film.
          </Reveal>
        </p>
        <figure className="about-photo">
          <img src={asset(profile.photo.src)} width={profile.photo.w} height={profile.photo.h} alt={profile.photo.alt} />
        </figure>
        <dl className="facts">
          <div>
            <dt>Now</dt>
            <dd>
              <Reveal className="block" delay={d(0.3)}>
                UX/UI designer at LocalizeDirect. Final year, Digital Communication and Multimedia Design, UEH.
              </Reveal>
            </dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              <Reveal className="block" delay={d(0.4)}>
                <a href={`mailto:${profile.email}`} tabIndex={preview ? -1 : 0}>
                  {profile.email}
                </a>
                <br />
                <a href={`tel:${profile.tel}`} tabIndex={preview ? -1 : 0}>
                  {profile.phone}
                </a>
                <br />
                {profile.city}
              </Reveal>
            </dd>
          </div>
        </dl>
      </div>
    </main>
  )
}
