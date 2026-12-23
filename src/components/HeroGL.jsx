import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import * as THREE from 'three'
import { small } from '../asset.js'
import { gsap } from '../motion.js'
import { scroll } from '../scroll.js'
import { intro } from '../intro.js'
import { layoutHero } from '../heroLayout.js'

// Opening, ported from the reference (readable/0zxf48tr0s5lq.js, functions el / ed / ec and shaders er / en).
// Every picture is a 3 x 4 plane with 16 x 16 segments on one perspective camera (fov 45, z 8). The vertex shader
// bends the whole field in view space by the damped scroll velocity (per render frame, not per second).
// Differences from the reference, on purpose: plain three.js instead of react-three-fiber, my own eight pictures and
// my own grid, and the scroll source is the virtual scroll in scroll.js.
const VERT = /* glsl */ `
uniform float uVelocity;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 viewPos = modelViewMatrix * vec4(position, 1.0);
  float distY = viewPos.y;
  float distX = viewPos.x;
  float drumRadius = 6.0;
  float velocityThreshold = 10.0;
  float power = 1.25;
  float zMultiplier = 0.85;
  float normalizedVelocity = clamp(abs(uVelocity) / velocityThreshold, 0.0, 1.0);
  float effectStrength = pow(normalizedVelocity, power);
  float bendDist = distY;
  float zOffset = -(bendDist * bendDist) / drumRadius * zMultiplier;
  viewPos.z += zOffset * effectStrength;
  float wrapOffset = -(distX * distX) / (drumRadius * 12.0);
  viewPos.z += wrapOffset * effectStrength;
  gl_Position = projectionMatrix * viewPos;
}`

const FRAG = /* glsl */ `
uniform sampler2D uTexture;
uniform float uOpacity;
uniform float uImageAspect;
uniform float uPlaneAspect;
uniform float uVelocity;
uniform float uGlossEnergy;
uniform float uMotionGloss;
uniform float uGlossShift;
varying vec2 vUv;

vec2 coverUv(vec2 uv) {
  if (uPlaneAspect > uImageAspect) {
    uv.y = (uv.y - 0.5) * (uImageAspect / uPlaneAspect) + 0.5;
  } else {
    uv.x = (uv.x - 0.5) * (uPlaneAspect / uImageAspect) + 0.5;
  }
  return uv;
}

void main() {
  vec2 coveredUv = clamp(coverUv(vUv), vec2(0.001), vec2(0.999));
  vec4 color = texture2D(uTexture, coveredUv);
  float velocityEnergy = clamp(abs(uVelocity) / 36.0, 0.0, 1.0);
  float glossEnergy = clamp(uGlossEnergy, 0.0, 1.0);
  float motionEnergy = clamp(uMotionGloss, 0.0, 1.0);
  float baseSheenAxis = coveredUv.x + coveredUv.y * 0.18;
  float baseCenter = 0.58 + (uGlossShift - 0.5) * 0.22;
  float baseGloss = exp(-pow((baseSheenAxis - baseCenter) / 0.22, 2.0)) * glossEnergy * 0.2;
  float motionDirection = uVelocity < 0.0 ? -1.0 : 1.0;
  float motionSheenAxis = coveredUv.x * motionDirection + coveredUv.y * 0.22;
  float motionSheenCenter = mix(-0.42, 0.42, uGlossShift);
  float motionGloss = exp(-pow((motionSheenAxis - motionSheenCenter) / 0.16, 2.0)) * motionEnergy * 0.32;
  float gloss = baseGloss + motionGloss;
  float centerMask = smoothstep(0.0, 0.18, coveredUv.x) * (1.0 - smoothstep(0.82, 1.0, coveredUv.x));
  float edgeShadow = (1.0 - centerMask) * glossEnergy * 0.07;
  float edgeVignette = smoothstep(0.0, 0.1, min(min(coveredUv.x, 1.0 - coveredUv.x), min(coveredUv.y, 1.0 - coveredUv.y)));
  color.rgb *= 1.0 + glossEnergy * 0.05;
  color.rgb *= 1.0 - edgeShadow;
  color.rgb *= mix(0.95, 1.0, edgeVignette);
  color.rgb += vec3(1.0) * gloss;
  color.a *= uOpacity;
  if (color.a <= 0.002) {
    discard;
  }
  gl_FragColor = color;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

// Eight pictures on an 8 column grid with 10vh rows. Rows 1 to 9 take part in the opening, the rest fade in after it.
// col / span: grid cell, xp / yp: offset in percent of the cell, d: parallax depth, w: width scale.
export const TILES = [
  { src: '/work/home/vinamilk.jpg', pos: [0.5, 0.5], d: 1.25, w: 1 },
  { src: '/work/home/opera.jpg', pos: [0.5, 0.5], d: 0.9, w: 1.1 },
  { src: '/work/home/board.jpg', pos: [0.5, 0.5], d: 1.5, w: 0.95 },
  { src: '/work/home/room.jpg', pos: [0.5, 0.5], d: 1.1, w: 1 },
  { src: '/work/home/cup.jpg', pos: [0.5, 0.5], d: 0.8, w: 0.9 },
  { src: '/work/home/poster.jpg', pos: [0.5, 0.5], d: 1.4, w: 1 },
  { src: '/work/home/rota.jpg', pos: [0.5, 0.3], d: 1.3, w: 0.9 },
  { src: '/work/home/illus.jpg', pos: [0.5, 0.5], d: 1.0, w: 0.9 },
  { src: '/work/home/dragons.jpg', pos: [0.2, 0.5], d: 0.8, w: 1.1 },
  { src: '/work/home/lotus.jpg', pos: [0.5, 0.5], d: 1.2, w: 1.05 },
  { src: '/work/home/pink-frame.jpg', pos: [0.5, 0.5], d: 1.0, w: 1 },
  { src: '/work/home/stickers.jpg', pos: [0.5, 0.5], d: 1.3, w: 1 },
  { src: '/work/home/matcha.jpg', pos: [0.5, 0.5], d: 0.9, w: 0.95 },
  { src: '/work/home/moto.jpg', pos: [0.5, 0.5], d: 1.1, w: 1.05 },
  { src: '/work/home/pocket.jpg', pos: [0.55, 0.5], d: 1.4, w: 0.9 },
  { src: '/work/home/shrine.jpg', pos: [0.5, 0.5], d: 1.0, w: 1 },
  { src: '/work/home/biscuit.jpg', pos: [0.5, 0.5], d: 1.2, w: 0.95 },
]

const T = { gather: 1.3, gStep: 0.07, hold: 0.25, scatter: 1.5, sStep: 0.08, ready: 0.12 }
const DEG = Math.PI / 180
const EI = 2 * Math.tan((22.5 * Math.PI) / 180) * 8 // world height of the view at z = 0
const clamp01 = (v) => Math.max(0, Math.min(1, v))
const lerp = (a, b, t) => a + (b - a) * t
const inOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const outCubic = (t) => 1 - Math.pow(1 - t, 3)
const inOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2
const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt))
const wx = (px, vw, vh) => ((px - vw / 2) / vh) * EI
const wy = (px, vh) => -((px - vh / 2) / vh) * EI
const wsize = (w, h, vh) => ({ width: (w * EI) / vh, height: (h * EI) / vh })
const stagger = (i, n, elapsed, dur, step) => (n <= 1 ? clamp01(elapsed / dur) : clamp01((elapsed - ((n - 1 - i) / (n - 1)) * step * n) / Math.max(0.001, dur)))

export default function HeroGL({ reduced }) {
  const canvasRef = useRef(null)
  const sec = useRef(null)
  const title = useRef(null)

  useLayoutEffect(() => {
    gsap.set(title.current, { yPercent: intro.done ? 0 : 110 })
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const slots = [...sec.current.querySelectorAll('[data-hero-tile]')]
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0, 8)
    const geometry = new THREE.PlaneGeometry(3, 4, 16, 16)
    const loader = new THREE.TextureLoader()

    const tiles = TILES.map((def, i) => {
      const uniforms = {
        uTexture: { value: null },
        uOpacity: { value: 0 },
        uImageAspect: { value: 0.75 },
        uPlaneAspect: { value: 0.75 },
        uVelocity: { value: 0 },
        uGlossEnergy: { value: 0.16 },
        uMotionGloss: { value: 0 },
        uGlossShift: { value: 0.5 },
      }
      const material = new THREE.ShaderMaterial({ transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide, uniforms, vertexShader: VERT, fragmentShader: FRAG })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.visible = false
      scene.add(mesh)
      const t = { def, i, mesh, material, uniforms, slot: slots[i], rect: null, loaded: false, fadeAt: null }
      t.ready = new Promise((resolve) => {
        loader.load(
          small(def.src),
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace
            tex.anisotropy = 8
            uniforms.uTexture.value = tex
            if (tex.image?.width) uniforms.uImageAspect.value = tex.image.width / tex.image.height
            t.loaded = true
            resolve()
          },
          undefined,
          () => resolve(),
        )
      })
      return t
    })
    // layout first: it decides how many pictures take part in the opening at this screen size
    let vw = window.innerWidth
    let vh = window.innerHeight
    const titleEl = sec.current.querySelector('.hero-title')
    const place = (first) => {
      const lay = layoutHero(vw, vh, TILES, 11, { w: titleEl.offsetWidth, h: titleEl.offsetHeight })
      sec.current.style.height = `${lay.heroH}px`
      sec.current.style.setProperty('--vh', `${vh}px`)
      tiles.forEach((t, i) => {
        const r = lay.rects[i]
        if (first) t.intro = i < lay.introCount
        t.placed = !!r
        t.slot.style.cssText = r ? `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px` : 'display:none'
      })
    }
    place(true)
    const introTiles = tiles.filter((t) => t.intro && t.placed)
    const nIntro = introTiles.length
    introTiles.forEach((t, k) => (t.introIndex = k))

    let lastW = vw
    let lastH = vh
    const resize = () => {
      const nw = window.innerWidth
      const nh = window.innerHeight
      // phone address bars change the height by small steps while scrolling: keep the layout still for those
      if (nw !== lastW || Math.abs(nh - lastH) > 150) {
        lastW = nw
        lastH = nh
        vw = nw
        vh = nh
        place(false)
      }
      vw = nw
      vh = nh
      renderer.setSize(vw, vh, false)
      camera.aspect = vw / vh
      camera.updateProjectionMatrix()
      measure()
      dirty = true
    }
    // document-space rectangles of the placeholders: bounding rect plus the scroll source of the page
    const measure = () => {
      const y = scroll.y()
      tiles.forEach((t) => {
        const r = t.slot.getBoundingClientRect()
        t.rect = { left: r.left, top: r.top + y, width: r.width, height: r.height }
      })
    }

    let phase = intro.done || reduced ? 'done' : 'loading'
    let phaseAt = performance.now()
    let dead = false
    let dirty = true
    const timers = []
    const setPhase = (p) => {
      phase = p
      phaseAt = performance.now()
      if (p === 'gather' || p === 'scatter') measure()
      dirty = true
    }
    const D = { gather: (T.gather + T.gStep * nIntro) * 1000, hold: T.hold * 1000, scatter: (T.scatter + T.sStep * nIntro) * 1000 }

    if (phase === 'loading') {
      scroll.lock()
      // start once half of the pictures are in, or after 1.5s with at least three, or after 4s whatever happens;
      // the rest fade in as they arrive
      const wait = new Promise((go) => {
        let k = 0
        const t0 = performance.now()
        const check = () => {
          const ms = performance.now() - t0
          if (k >= nIntro / 2 || (ms >= 1500 && k >= 3) || ms >= 4000) go()
        }
        introTiles.forEach((t) => t.ready.then(() => (k++, check())))
        timers.push(setTimeout(check, 1500), setTimeout(check, 4000))
      })
      wait.then(() => {
        if (dead || phase === 'done') return
        timers.push(
          setTimeout(() => {
            setPhase('gather')
            timers.push(
              setTimeout(() => {
                setPhase('hold')
                timers.push(
                  setTimeout(() => {
                    setPhase('scatter')
                    gsap.to(title.current, { yPercent: 0, duration: 1.2, ease: 'pageSpread', delay: 0.3 })
                    timers.push(
                      setTimeout(() => {
                        setPhase('done')
                        intro.done = true
                        scroll.unlock()
                      }, D.scatter),
                    )
                  }, D.hold),
                )
              }, D.gather),
            )
          }, T.ready * 1000),
        )
      })
    }

    // the visitor can skip the opening (the "Selected work" button)
    intro.skip = () => {
      if (phase === 'done') return false
      timers.forEach(clearTimeout)
      timers.length = 0
      gsap.killTweensOf(title.current)
      gsap.set(title.current, { yPercent: 0 })
      setPhase('done')
      intro.done = true
      scroll.unlock()
      return true
    }

    // pointer
    const m = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e) => {
      m.tx = (e.clientX / vw) * 2 - 1
      m.ty = (e.clientY / vh) * 2 - 1
      dirty = true
    }
    const onLeave = () => {
      m.tx = m.ty = 0
      dirty = true
    }
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerleave', onLeave)
      window.addEventListener('blur', onLeave)
    }
    window.addEventListener('resize', resize)
    const ro = new ResizeObserver(() => {
      measure()
      dirty = true
    })
    ro.observe(sec.current)
    // the name block can change size without the window changing (fonts, text wrapping, device mode): lay the pictures out again so none lands on the words
    let tw = titleEl.offsetWidth
    let th = titleEl.offsetHeight
    const tro = new ResizeObserver(() => {
      if (titleEl.offsetWidth === tw && titleEl.offsetHeight === th) return
      tw = titleEl.offsetWidth
      th = titleEl.offsetHeight
      place(false)
    })
    tro.observe(titleEl)
    window.addEventListener('load', resize)
    document.fonts?.ready.then(() => {
      place(false)
      resize()
    })
    resize()
    requestAnimationFrame(() => requestAnimationFrame(resize))

    // one frame: scroll delta -> damped velocity -> pose of every plane -> uniforms -> render
    let prev = scroll.y()
    let velocity = 0
    const tick = (_t, dtMs) => {
      if (scroll.covered) return
      if (dead) return
      const dt = Math.min(dtMs / 1000, 0.05)
      const cur = scroll.y()
      const delta = cur - prev
      prev = cur
      const target = Math.max(-80, Math.min(80, Math.abs(delta) > 0.25 ? delta : 0))
      velocity = damp(velocity, target, 4, dt)
      if (Math.abs(velocity) < 0.01 && target === 0) velocity = 0
      m.x = damp(m.x, m.tx, 3.5, dt)
      m.y = damp(m.y, m.ty, 3.5, dt)

      const hero = sec.current
      const top = scroll.docTop(hero)
      const near = cur >= top - vh && cur <= top + hero.offsetHeight + vh
      canvas.style.visibility = phase !== 'done' || near ? 'visible' : 'hidden'
      if (!near && phase === 'done') return
      const moving = Math.abs(velocity) > 0.01 || Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) > 5e-4
      if (phase === 'done' && !dirty && !moving && delta === 0 && !tiles.some((t) => t.fadeAt !== null && performance.now() - t.fadeAt < 600)) {
        return
      }
      dirty = false

      const I = (performance.now() - phaseAt) / 1000
      const mobile = vw < 700
      // the stack in the middle of the screen
      let sh = Math.min(vh * 0.38, 440)
      let sw = sh * 0.75
      const cap = vw * 0.5
      if (sw > cap) {
        sw = cap
        sh = sw / Math.max(0.2, 0.75)
      }
      const stack = { left: vw / 2 - sw / 2, top: vh / 2 - sh / 2, width: sw, height: sh }
      const ss = wsize(stack.width, stack.height, vh)

      tiles.forEach((t) => {
        const { def, mesh, uniforms } = t
        if (!t.rect || !t.placed) {
          mesh.visible = false
          return
        }
        // target pose
        const l = t.rect.top - cur
        const px = t.rect.left + t.rect.width / 2
        const lim = mobile ? 22 : 90
        const py = l + t.rect.height / 2 + Math.max(-lim, Math.min(lim, cur * (def.d - 0.84) * (mobile ? 0.06 : 0.24)))
        const sz = wsize(t.rect.width, t.rect.height, vh)
        const j = { x: wx(px, vw, vh), y: wy(py, vh), width: sz.width, height: sz.height, rotation: 0 }

        let E = j.x, Dd = j.y, N = j.width, M = j.height, Tz = j.rotation, R = 1, A = true, L = 0
        if (t.intro && phase !== 'done') {
          const a = nIntro > 1 ? (nIntro - 1 - t.introIndex) / (nIntro - 1) : 0
          const g = { startX: (t.introIndex % 2 === 0 ? -1 : 1) * 1.4 * (0.6 + 0.4 * a), startY: 5.5 + 1.2 * a, stackX: wx(stack.left + stack.width / 2, vw, vh), stackY: wy(stack.top + stack.height / 2, vh) }
          if (phase === 'loading') A = false
          else if (phase === 'gather') {
            const k = inOutCubic(stagger(t.introIndex, nIntro, I, T.gather, T.gStep))
            E = lerp(g.startX, g.stackX, k); Dd = lerp(g.startY, g.stackY, k); N = ss.width; M = ss.height; Tz = lerp(-0.4, 0, k)
            R = clamp01(1.4 * k); A = R > 0.001
          } else if (phase === 'hold') {
            E = g.stackX; Dd = g.stackY; N = ss.width; M = ss.height; Tz = 0; R = 1
          } else if (phase === 'scatter') {
            const k = inOutCubic(outCubic(stagger(t.introIndex, nIntro, I, T.scatter, T.sStep)))
            E = lerp(g.stackX, j.x, k); Dd = lerp(g.stackY, j.y, k); N = lerp(ss.width, j.width, k); M = lerp(ss.height, j.height, k); Tz = lerp(0, j.rotation, k)
            R = 1; L = k
          }
        } else if (!t.intro && phase !== 'done') {
          A = false
        } else {
          L = 1
        }
        if (!A) {
          mesh.visible = false
          return
        }
        let F = 0
        if (!reduced && L > 0) {
          E += 0.45 * m.x * def.d * L
          Dd -= 0.3 * m.y * def.d * L
          F = (0.22 * m.x - 0.16 * m.y) * def.d * L
        }
        const G = reduced ? 0 : velocity
        const J = reduced ? 0 : clamp01(Math.abs(G) / 28)
        const X = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(0.0012 * cur * (0.8 + 0.45 * def.d) + F)
        const V = R * J * 0.46
        // pictures that are not part of the opening fade in once it is done
        if (!t.intro && phase === 'done') {
          if (t.fadeAt === null) t.fadeAt = performance.now()
          const e = clamp01((performance.now() - t.fadeAt) / 550)
          const k = inOutSine(e)
          R *= k
          const s = lerp(0.97, 1, k)
          N *= s; M *= s
          if (e < 1) dirty = true
        }
        uniforms.uVelocity.value = G
        uniforms.uGlossEnergy.value = 0.16 * R
        uniforms.uMotionGloss.value = V
        uniforms.uGlossShift.value = X
        uniforms.uOpacity.value = R
        uniforms.uPlaneAspect.value = N / M
        t.material.transparent = R < 1
        mesh.position.set(E, Dd, 0)
        mesh.rotation.z = Tz
        mesh.scale.set(N / 3, M / 4, 1)
        mesh.renderOrder = t.intro && phase !== 'done' ? nIntro - t.introIndex : 1
        mesh.visible = A
      })
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)

    return () => {
      dead = true
      intro.skip = null
      timers.forEach(clearTimeout)
      gsap.ticker.remove(tick)
      ro.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('load', resize)
      tro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      if (phase !== 'done') scroll.unlock()
      tiles.forEach((t) => {
        t.material.dispose()
        t.uniforms.uTexture.value?.dispose()
      })
      geometry.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <section className="hero hero-gl" ref={sec} data-hero-section aria-label="Introduction">
      <div className="hero-slots" aria-hidden="true">
        {TILES.map((t, i) => (
          <div key={i} data-hero-tile={i} className="hero-slot" />
        ))}
      </div>
      <h1 className="hero-title">
        <span className="mask hero-mask">
          <span className="mask-in gs-in" ref={title}>
            <span>Han Bui</span>
            <span>UX/UI designer who also does graphic design and motion. Based in Saigon.</span>
          </span>
        </span>
      </h1>
      {createPortal(<canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />, document.body)}
    </section>
  )
}
