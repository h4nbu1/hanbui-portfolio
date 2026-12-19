# Handoff: Han Bui portfolio (V16)

You are taking over a personal portfolio website from another AI assistant. Read this whole file first, then open the project folder and start from "First steps".

## 1. Who you are working for

Han (Bui Ngoc Han), a UX/UI designer in Saigon who also does graphic design and motion. The site is her personal portfolio, aimed at university lecturers and design teams. She is not a developer by training but runs the code herself.

**How to talk to her**
- Reply in Vietnamese. Keep replies short and direct. No emoji. No long dashes.
- Do not mirror frustration. If she is upset, stay calm, fix the thing, report briefly.
- Do not make up proof: no invented clients, numbers, awards, quotes or statistics.
- Ask before downloading anything or sending anything on her behalf.

## 2. Project facts

- Folder: `hanbui-portfolio-V16` (Vite 7, React 19, GSAP, Lenis, three.js for the hero).
- Run locally: `npm install` then `npm run dev`, open `http://localhost:5173`. Node 22.
- Build: `npx vite build --base=./` (output in `dist/`). `vercel.json` exists, so Vercel works; deploy and domain are not done yet.
- Scrolling is a custom virtual scroll (`src/scroll.js`), so clicking elements that are off screen can fail in automated tests. In Playwright use `element.evaluate(e => e.click())`.

## 3. Design rules (strict, she cares a lot)

1. One single text size site-wide (15px, weight 400). Emphasis only by bold vs regular. A little hierarchy is allowed only inside case-study descriptions.
2. No big or oversized type, no many font sizes.
3. Generous padding. Nothing close to edges. Bigger gaps between sections than between items. Consistent components.
4. Clean, premium, minimal. Avoid AI-slop tells: no gradients for decoration, no glows, no icon-in-tinted-square cards, no stock sections.
5. Site copy: plain English, short, no jargon, no marketing hype.
6. Position her as UX/UI-leaning, plus graphic design and motion.
7. When delivering iterated versions, put each version in its own folder (V1, V2, ...) and never overwrite older ones.

## 4. Code map

- `src/data.js`: all projects. This is where most edits happen.
- `src/App.jsx`: routing between pages. `WITH_PICTURE` is the ordered list of projects shown in the gallery (by slug).
- `src/components/Case.jsx`: the case study page (`Case` wrapper, `CaseInner`, `Frame`, `.case-hero`, `.case-media`).
- `src/components/Work.jsx`, `HomePage.jsx`, `IndexPage.jsx`: gallery and home.
- `src/components/Hero.jsx`, `HeroGL.jsx`, `heroLayout.js`: hero with floating pictures and three.js.
- `src/components/Ld*.jsx`: custom LocalizeDirect case pieces (compare, form, portfolio).
- `src/styles.css`: all styles. `src/motion.js`, `src/scroll.js`, `src/hooks.js`: animation and scroll helpers.
- `src/asset.js`: bundles every image in `src/images/**` (jpg, png, webp). In data, an image is referenced as `/work/<slug>/<file>.jpg` and lives at `src/images/work/<slug>/<file>.jpg`.

### Project schema in `src/data.js`

```js
{
  slug: 'meo-moc',
  group: 'identity',            // product | identity | motion
  name: 'Meo Moc',
  kind: 'Brand identity for a photo booth',
  year: '2026',
  status: 'live',
  preview: { src: '/work/meo-moc/charms.jpg', w: 1122, h: 1402, pos: '50% 50%' },
  lede: 'One or two plain sentences.',
  role: 'Brand identity, illustration, brand guidelines',
  layout: 'wide',               // optional flags: seam, fit, plates, link, pad
  fit: true,
  sections: [{ h: 'Idea', p: ['...'] }, { h: 'System', p: ['...'] }],
  media: [
    { layout: 'full',   items: [{ src, w, h, alt, caption? }] },   // layouts: full | row | narrow | grid3 | fit
    { layout: 'narrow', items: [...] },
  ],
}
```

If the first media item has the same `src` as `preview`, it is skipped (the hero already shows it). To add a project: add the images, add the object to `data.js`, add its slug to `WITH_PICTURE` in `App.jsx`.

### Image pipeline

Export JPEG quality about 82, progressive, max width about 2000 (up to 2600 tall). Keep `w` and `h` in data equal to the real pixel size. Use descriptive `alt` text.

## 5. Current state of the work

Gallery order (`WITH_PICTURE`): localizedirect, pawfect, the-con-dao, rota, laman, meo-moc, hoi, dermarium, fnb-archive, boi, yi-fat-tea, illustration.

Done recently: added Laman's Con Dao, Dermarium, F&B Archive, Illustrations, Yi Fat Tea Merchant, Meo Moc. Removed CGI OOH and Firstleaf from the gallery. Implemented the "fit" layout and changed several thumbnails.

**Meo Moc** (latest): brand identity for a photo booth. Case page interleaves brand guideline pages with photo mockups (cover, logo, keychain, logo backgrounds, primary colours, colour combinations, tote bag, typeface, type on colour, mascot illustrations, lamp post stickers). Guideline pages are rendered from her PDF; mockups were generated in ChatGPT and approved by her one by one. Only the images she approved are used. Name card and other mockups were rejected as too "AI looking".

## 6. Open items

- Before and after animations for the Case Studies and Pricing sections.
- LinkedIn and Behance URLs (not filled in).
- Deploy and domain (Vercel or Netlify).
- Test on real phones and tablets.
- A caveat on the thesis statistics (needs her to confirm the wording).
- Leftover files on her Mac: folder `_pf_tmp` and `meomoc-logo-ref.jpg` in `Projects`. The previous assistant could not delete them; she should delete them herself.

## 7. How to work in this codebase

1. Read `src/data.js`, `src/App.jsx` and `src/components/Case.jsx` before changing anything.
2. Make small edits. Do not refactor unrelated code.
3. After each change, run `npm run dev` and check the page in a browser at desktop width (1440) and phone width (390). Look for text touching edges, mixed font sizes, and images that are blurry or wrong in crop.
4. Run `npx vite build --base=./` before saying a change is done. It must pass without errors.
5. Report to her in Vietnamese in a few lines: what changed, where to look, and anything she must do herself.

## 8. Brand notes for Meo Moc (if she asks for more work on it)

- Logo: winking cat head with stacked blocky "MEO MOC". Always use the logo files exactly as given; never redraw, recolour or stretch.
- Colours: red `#8F131B`, cream `#F2E5C9`, brown `#583227`. Secondary: olive `#C6BD83`, pink `#F2CBCF`, tan `#E3BE9B`, mint `#CFE5E1`, off-white `#F2EDE4`.
- Fonts: Texturina (primary), Quicksand (secondary), Fuzzy Bubbles (handwritten display).
- Illustrations: hand drawn brown line art cats with pink and mint fills (drawn by Han). Use them as drawn.
- Sample copy from the guideline: "capture the love", "days fade away, but moments stay".
