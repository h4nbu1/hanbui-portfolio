// Places the small pictures around the name, in pixels, for the viewport at hand.
// Cells of one grid never overlap, every picture sits inside its own cell, and cells that touch the
// name are left out, so pictures cannot stick to each other or to the text at any size.
const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

export const tileBase = (vw, vh) => {
  if (vw < 700) return Math.min(vw * 0.2, vh * 0.14)
  if (vw < 1100 && vh > vw) return Math.min(vw * 0.15, vh * 0.12, 140)
  return Math.min(vw * 0.095, vh * 0.19, 190)
}

function cellsFor(vw, vh, base, area, avoid) {
  const gx = Math.max(24, vw * 0.03)
  const left = gx
  const width = vw - gx * 2
  const cols = Math.max(2, Math.floor(width / (base * 1.1 * 1.3)))
  const rows = Math.max(1, Math.floor(area.h / (base * 1.1 * 1.333 * 1.25)))
  const cw = width / cols
  const ch = area.h / rows
  const out = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = { x: left + c * cw, y: area.y + r * ch, w: cw, h: ch }
      if (avoid) {
        const a = avoid
        if (cell.x < a.x + a.w && cell.x + cell.w > a.x && cell.y < a.y + a.h && cell.y + cell.h > a.y) continue
      }
      out.push(cell)
    }
  }
  return out
}

// evenly spread picks, ordered around the centre so the ring stays balanced
function pick(cells, n, cx, cy) {
  const ordered = [...cells].sort((a, b) => Math.atan2(a.y + a.h / 2 - cy, a.x + a.w / 2 - cx) - Math.atan2(b.y + b.h / 2 - cy, b.x + b.w / 2 - cx))
  const m = Math.min(n, ordered.length)
  const res = []
  for (let i = 0; i < m; i++) res.push(ordered[Math.floor((i * ordered.length) / m)])
  return res
}

const coprime = (n) => {
  const g = (a, b) => (b ? g(b, a % b) : a)
  for (const s of [5, 3, 7, 4, 2]) if (g(s, n) === 1) return s
  return 1
}

export const isPortrait = (vw, vh) => vw < 700 || (vw < 1100 && vh > vw)

// Phones and portrait tablets: two lanes, left and right, the pictures alternate between them and are offset in height
// (a zigzag), as on the reference. Two sit above the name, two below, the rest continue down the page.
function layoutPortrait(vw, vh, defs, title) {
  const side = vw < 700 ? 16 : 28
  const gap = vw < 700 ? 14 : 20
  const top = vw < 700 ? 60 : 76
  const laneW = (vw - side * 2 - gap) / 2 // a picture never wider than its lane, so lanes never touch
  const tTop = vh / 2 - title.h / 2
  const tBot = vh / 2 + title.h / 2
  const stepF = 0.6
  const availUp = tTop - gap - top
  const availDn = vh - side - 12 - (tBot + gap)
  const hUp = availUp / (1 + stepF)
  const hDn = availDn / (1 + stepF)
  let h = Math.min(hUp, hDn, ((vw < 700 ? laneW * 0.92 : Math.min(laneW * 0.55, 150)) * 4) / 3)
  h = Math.max(h, 70)
  // small pictures: never wider than 30% of the screen (150px on a tablet)
  const w0 = Math.min((h * 3) / 4, vw * 0.3, vw < 700 ? 999 : 150)
  const size = (id) => {
    const k = 0.82 + 0.28 * hash(id + 3)
    const w = w0 * k
    return { w, h: (w * 4) / 3 }
  }
  // the two lanes are kept apart by at least 10% of the width, so pictures in neighbouring lanes never touch
  const mid = vw / 2
  const sep = vw * 0.05
  const jitter = (id, lane, w) => {
    const lo = lane === 0 ? side : mid + sep
    const hi = lane === 0 ? mid - sep - w : vw - side - w
    return lo + (0.05 + 0.95 * hash(id + 17)) * Math.max(0, hi - lo)
  }
  const rects = new Array(defs.length).fill(null)
  const put = (id, lane, topY) => {
    const { w, h: hh } = size(id)
    rects[id] = { left: jitter(id, lane, w), top: topY, width: w, height: hh }
    return rects[id]
  }
  // above the name: nearest on the right lane, the next one up on the left lane, higher by stepF of a picture
  const a1 = put(0, 1, tTop - gap - size(0).h)
  put(1, 0, a1.top - 0.6 * a1.height)
  // below the name: nearest on the left lane, the next one down on the right lane
  const b1 = put(2, 0, tBot + gap)
  put(3, 1, b1.top + 0.6 * b1.height)
  // the rest continue down the page, alternating lanes, with air between them
  let y = vh * 1.0
  let lane = 1
  let bottom = 0
  for (let id = 4; id < defs.length && id < 10; id++) {
    const r = put(id, lane, y)
    y = r.top + (0.78 + 0.3 * hash(id + 5)) * r.height + gap
    bottom = Math.max(bottom, r.top + r.height)
    lane = 1 - lane
  }
  const heroH = Math.round(Math.max(vh * 1.5, bottom + vh * 0.3))
  return { rects, introCount: 4, heroH }
}


// Landscape tablets: the grid above leaves a few big cells, so pictures drift apart. Here they sit in an even frame:
// five across the band above the name, five across the band below it (the two rows zigzag against each other). Every picture is as large as its band allows.
export const isTabletLandscape = (vw, vh) => vw >= vh && (vw < 1100 || (vw < 1400 && vw / vh < 1.5))

function layoutTablet(vw, vh, defs, title) {
  const gx = Math.max(28, vw * 0.035)
  const top = 76
  const bottom = 28
  const gap = 22
  const tTop = vh / 2 - title.h / 2
  const tBot = vh / 2 + title.h / 2
  const bandUp = tTop - gap - top
  const bandDn = vh - bottom - (tBot + gap)
  const h = Math.min(bandUp, bandDn) * 0.8
  const base = Math.min((h * 3) / 4, vw * 0.14)
  const width = vw - gx * 2
  const slots = []
  const row = (y0, band, phase) => {
    for (let i = 0; i < 5; i++) {
      const w = Math.min(base * 0.9, (width / 5) * 0.8)
      const hh = (w * 4) / 3
      const cx = gx + ((i + 0.5) / 5) * width
      const zig = (band - hh) * 0.5 * (i % 2 === phase ? 1 : -1) * 0.8
      slots.push({ cx, cy: y0 + band / 2 + zig, w, hh })
    }
  }
  row(top, bandUp, 0)
  row(tBot + gap, bandDn, 1)
  return slots
}

// defs: [{ w }]  nIntro: how many take part in the opening  title: { w, h }
export function layoutHero(vw, vh, defs, nIntro, title) {
  if (isPortrait(vw, vh)) return layoutPortrait(vw, vh, defs, title)
  if (isTabletLandscape(vw, vh)) return layoutTabletFull(vw, vh, defs, nIntro, title)
  const base = tileBase(vw, vh)
  const top = 76
  const bottom = 28
  const gap = 18
  const avoid = { x: vw / 2 - title.w / 2 - gap, y: vh / 2 - title.h / 2 - gap, w: title.w + gap * 2, h: title.h + gap * 2 }
  const first = cellsFor(vw, vh, base, { y: top, h: vh - top - bottom }, avoid)
  const introCount = Math.min(nIntro, first.length)
  const heroH = Math.round(vh * 2)
  const second = cellsFor(vw, vh, base, { y: Math.round(vh * 1.08), h: heroH - vh * 1.08 - vh * 0.12 }, null)
  const later = Math.min(defs.length - introCount, second.length, 6)
  const rects = new Array(defs.length).fill(null)
  const place = (list, ids) => {
    const step = coprime(list.length)
    ids.forEach((id, k) => {
      const cell = list[(k * step) % list.length]
      const w = base * defs[id].w
      const h = (w * 4) / 3
      const sx = Math.max(0, cell.w - w)
      const sy = Math.max(0, cell.h - h)
      rects[id] = { left: cell.x + (0.04 + 0.92 * hash(id + 1)) * sx, top: cell.y + (0.04 + 0.92 * hash(id + 9)) * sy, width: w, height: h }
    })
  }
  const a = pick(first, introCount, vw / 2, vh / 2)
  const b = pick(second, later, vw / 2, vh * 1.5)
  place(a, defs.map((_, i) => i).slice(0, introCount))
  place(b, defs.map((_, i) => i).slice(introCount, introCount + later))
  return { rects, introCount, heroH }
}

function layoutTabletFull(vw, vh, defs, nIntro, title) {
  const slots = layoutTablet(vw, vh, defs, title)
  const introCount = Math.min(nIntro, slots.length)
  const base = tileBase(vw, vh)
  const heroH = Math.round(vh * 2)
  const second = cellsFor(vw, vh, base, { y: Math.round(vh * 1.08), h: heroH - vh * 1.08 - vh * 0.12 }, null)
  const later = Math.min(defs.length - introCount, second.length, 6)
  const rects = new Array(defs.length).fill(null)
  // angular order around the centre, like the grid path, so the opening reads the same way
  const ordered = [...slots].sort((a, b) => Math.atan2(a.cy - vh / 2, a.cx - vw / 2) - Math.atan2(b.cy - vh / 2, b.cx - vw / 2))
  ordered.slice(0, introCount).forEach((sl, id) => {
    const k = defs[id].w || 1
    const w = sl.w * (0.92 + 0.08 * k)
    const hh = (w * 4) / 3
    rects[id] = { left: sl.cx - w / 2, top: sl.cy - hh / 2, width: w, height: hh }
  })
  const b = pick(second, later, vw / 2, vh * 1.5)
  const step = coprime(b.length)
  for (let k = 0; k < later; k++) {
    const id = introCount + k
    const cell = b[(k * step) % b.length]
    const w = base * defs[id].w
    const h = (w * 4) / 3
    rects[id] = { left: cell.x + (0.04 + 0.92 * hash(id + 1)) * Math.max(0, cell.w - w), top: cell.y + (0.04 + 0.92 * hash(id + 9)) * Math.max(0, cell.h - h), width: w, height: h }
  }
  return { rects, introCount, heroH }
}
