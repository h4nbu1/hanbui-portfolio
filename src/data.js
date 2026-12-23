// All site content lives here. Edit text, add projects, swap images.
// Images go in /public/work/<slug>/ and are referenced as /work/<slug>/file.jpg

export const profile = {
  name: 'Han Bui',
  email: 'buingochan0808@gmail.com',
  photo: { src: '/about/han.jpg', w: 1493, h: 1662, alt: 'Black and white portrait of Han Bui' },
  phone: '(+84) 933 070 834',
  tel: '+84933070834',
  city: 'Saigon, Vietnam',
}

// The red thread: one way of thinking, carried from product to brand to motion.
export const groups = [
  { id: 'product', title: 'Digital product' },
  { id: 'identity', title: 'Identity' },
  { id: 'motion', title: 'Motion and 3D' },
]

export const projects = [
  // ───────────── DIGITAL PRODUCT
  {
    slug: 'localizedirect',
    group: 'product',
    name: 'LocalizeDirect',
    kind: 'Website and web app redesign',
    year: '2026',
    status: 'live',
    preview: { src: '/work/localizedirect/thumb.jpg', w: 1800, h: 2080, pos: '50% 50%' },
    hero: { src: '/work/localizedirect/ld-card.jpg', w: 1195, h: 747, pos: '28% 50%' },
    lede: 'A redesign of the LocalizeDirect website and its Order Online flow, from research to shipped pages. Graduation project, designed and built by me.',
    role: 'UX/UI design, illustration, front end',
    sections: [
      {
        h: 'Problem',
        p: ['The old site used stock illustrations, sent Case Studies to a 9.6 MB PDF, and Order Online asked for 21 fields before payment.'],
      },
      {
        h: 'What I did',
        p: [
          'Drew a custom illustration set and a brand guideline, rebuilt the navigation, split Portfolio and Case Studies into their own pages, simplified pricing and added contents lists to long documents.',
          'For Order Online I sorted the 21 fields with the project team: 7 before payment, 11 after, 3 removed. A clickable step tracker shows where the customer is.',
        ],
      },
      {
        h: 'Result',
        p: [
          'Interactive sessions rose from 30.4% to 38.1% after launch. WAVE contrast errors on the home page fell from 46 to 1, and Lighthouse accessibility reached 89 to 91. Order Online was approved by the CEO and shipped on 22 October 2026.',
        ],
      },
    ],
    media: [],
  },
  {
    slug: 'controla',
    group: 'identity',
    name: 'Controla',
    kind: 'Brand and website visual direction',
    year: '2026',
    status: 'live',
    preview: { src: '/work/controla/thumb.jpg', w: 1752, h: 2336, pos: '50% 50%' },
    lede: 'Visual direction and an illustration set for Controla, a Swedish cybersecurity platform for small businesses without an IT team.',
    role: 'Design consultant, brand and website visual direction, illustration',
    layout: 'wide',
    fit: true,
    sections: [
      { h: 'Role', p: ['Controla is a startup in Stockholm. I worked with the team as a design consultant for three months, from June to September 2026, advising on the visual direction of the brand and the website.'] },
      { h: 'Idea', p: ['Cybersecurity feels heavy and technical, and the people Controla serves are not technical. The direction is calm and human: plenty of white space, one clear blue for action, and hand drawn people instead of locks and shields.'] },
      { h: 'Illustration set', p: ['I drew 18 illustrations in one loose black line with a single blue accent. The cards show how they sit in the brand: on the brand colours and type, inside app cards, and as small icons, so the product and the marketing site speak in the same voice.'] },
    ],
    media: [
      { layout: 'full', items: [
        { src: '/work/controla/site-1.jpg', w: 1440, h: 1030, alt: 'Controla home page, hero', caption: 'Hero section of the Controla website' },
      ] },
      { layout: 'full', items: [
        { src: '/work/controla/row-r1.jpg', w: 3600, h: 1750, alt: 'Illustrations on three brand cards: a person in a hammock, a person untangling a thread, a checklist' },
      ] },
      { layout: 'full', items: [
                { src: '/work/controla/site-3.jpg', w: 1440, h: 810, alt: 'Controla home page, value section with illustrations' },
      ] },
      { layout: 'full', items: [
        { src: '/work/controla/row-r2.jpg', w: 3600, h: 1750, alt: 'Illustrations on three brand cards: a notebook, a high five, status cards' },
      ] },
      { layout: 'full', items: [
        { src: '/work/controla/site-5.jpg', w: 1440, h: 610, alt: 'Controla home page, closing call to action' },
      ] },
      { layout: 'full', items: [
        { src: '/work/controla/row-r3.jpg', w: 3600, h: 1750, alt: 'Illustrations inside Controla app cards: welcome, priority task, and a list of icons' },
      ] },
    ],
  },
  {
    slug: 'pawfect',
    group: 'product',
    name: 'Pawfect',
    kind: 'Mobile product',
    year: '2026',
    status: 'live',
    preview: { src: '/work/pawfect/card.jpg', w: 1538, h: 1266, pos: '50% 50%' },
    lede: 'A mobile app that turns micro-donations into a gamified journey, with proof of where every contribution lands.',
    role: 'UX research, UI design',
    sections: [
      {
        h: 'Problem',
        p: ['Animal rescue in Vietnam has a trust gap. People want to help, but they cannot see where their money goes.'],
      },
      {
        h: 'Idea',
        p: [
          'Make small giving feel like play, and make every purchase traceable: an evidence ledger links each in-app action to shelter receipts and updates.',
        ],
      },
      {
        h: 'Process',
        p: ['Eight weeks in four steps: research, strategy and framework, UI and prototyping, usability testing and refinement.'],
      },
    ],
    layout: 'wide',
    seam: true,
    media: [
      { layout: 'full', items: [{ src: '/work/pawfect/port-01.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 1 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-02.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 2 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-03.jpg', w: 1401, h: 706, alt: 'Pawfect, board 3 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-04.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 4 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-05.jpg', w: 1401, h: 1401, alt: 'Pawfect, board 5 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-06.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 6 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-07.jpg', w: 1401, h: 4998, alt: 'Pawfect, board 7 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-08.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 8 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-09.jpg', w: 1401, h: 3181, alt: 'Pawfect, board 9 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-10.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 10 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-11.jpg', w: 1401, h: 1401, alt: 'Pawfect, board 11 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-12.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 12 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-13.jpg', w: 1401, h: 1944, alt: 'Pawfect, board 13 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-14.jpg', w: 1401, h: 4386, alt: 'Pawfect, board 14 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-15.jpg', w: 1401, h: 2499, alt: 'Pawfect, board 15 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-16.jpg', w: 1401, h: 3489, alt: 'Pawfect, board 16 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-17.jpg', w: 1401, h: 1057, alt: 'Pawfect, board 17 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-18.jpg', w: 1401, h: 1302, alt: 'Pawfect, board 18 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-19.jpg', w: 1401, h: 1870, alt: 'Pawfect, board 19 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-20.jpg', w: 1401, h: 1229, alt: 'Pawfect, board 20 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-21.jpg', w: 1401, h: 1058, alt: 'Pawfect, board 21 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-22.jpg', w: 1401, h: 1058, alt: 'Pawfect, board 22 of 23' }] },
      { layout: 'full', items: [{ src: '/work/pawfect/port-23.jpg', w: 1401, h: 4998, alt: 'Pawfect, board 23 of 23' }] },
    ],
  },
  {
    slug: 'the-con-dao',
    group: 'product',
    name: 'The Con Dao',
    kind: 'Website and packaging',
    year: '2026',
    status: 'live',
    preview: { src: '/work/the-con-dao/thumb.jpg', w: 2000, h: 1333, pos: '50% 50%' },
    hero: { src: '/work/the-con-dao/card.jpg', w: 1100, h: 733, pos: '40% 50%' },
    lede: 'A website and a biscuit box for The Con Dao, a small brand that turns the flavours of Con Dao island into something you can carry home.',
    role: 'Web design, packaging design',
    link: { label: 'Visit thecondao.com', href: 'https://thecondao.com' },
    sections: [
      {
        h: 'Website',
        p: ['The page follows the order of a visit: one line, then heritage, product and souvenirs. A calm green and a handwritten logotype keep it close to the island, and the layout stays light so the product is the only loud thing.'],
      },
      {
        h: 'Packaging',
        p: ['The box for the sea almond biscuit is painted in the greens of the bàng tree, with the biscuits drawn large on the front and the key facts held in small seals: 120 g, no preservatives, 100% sea almond from Con Dao.'],
      },
    ],
    layout: 'wide',
    seam: true,
    media: [
      { layout: 'full', items: [{ src: '/work/the-con-dao/site-1.jpg', w: 1800, h: 2366, alt: 'The Con Dao website, home page' }] },
      { layout: 'full', items: [{ src: '/work/the-con-dao/site-2.jpg', w: 1800, h: 2366, alt: 'The Con Dao website, from sea almond to heritage biscuit' }] },
      { layout: 'full', items: [{ src: '/work/the-con-dao/site-3.jpg', w: 1800, h: 1780, alt: 'The Con Dao website, keepsakes and footer' }] },
      {
        layout: 'row',
        pad: true,
        items: [
          { src: '/work/the-con-dao/pack-rock.jpg', w: 816, h: 1159, alt: 'The biscuit box on stacked stone with sea almond leaves', caption: 'Packaging' },
          { src: '/work/the-con-dao/pack-close.jpg', w: 667, h: 710, alt: 'Close up of the box lying in shallow water' },
        ],
      },
      { layout: 'full', items: [{ src: '/work/the-con-dao/pack-forest.jpg', w: 2000, h: 1334, alt: 'Two boxes resting against a tree root' }] },
    ],
  },
  {
    slug: 'rota',
    group: 'product',
    name: 'ROTA',
    kind: 'Website and print',
    year: '2026',
    status: 'live',
    preview: { src: '/work/rota/thumb.jpg', w: 1800, h: 2413, pos: '50% 50%' },
    hero: { src: '/work/rota/card.jpg', w: 1000, h: 1315, pos: '50% 0%' },
    lede: 'A bilingual website and printed system for a Japanese inspired restaurant in Munich, built from one fire red.',
    role: 'Web design, print design',
    link: { label: 'Visit rota-restaurant.de', href: 'https://www.rota-restaurant.de/' },
    sections: [
      {
        h: 'System',
        p: ['German and English as equals on screen, then the same fonts, colours and flower motif across menus, business card, voucher and letter.'],
      },
    ],
    layout: 'wide',
    seam: true,
    media: [
      { layout: 'full', items: [{ src: '/work/rota/site-1.jpg', w: 1800, h: 2366, alt: 'ROTA website, part 1 of 6' }] },
      { layout: 'full', items: [{ src: '/work/rota/site-2.jpg', w: 1800, h: 2366, alt: 'ROTA website, part 2 of 6' }] },
      { layout: 'full', items: [{ src: '/work/rota/site-3.jpg', w: 1800, h: 2366, alt: 'ROTA website, part 3 of 6' }] },
      { layout: 'full', items: [{ src: '/work/rota/site-4.jpg', w: 1800, h: 2366, alt: 'ROTA website, part 4 of 6' }] },
      { layout: 'full', items: [{ src: '/work/rota/site-5.jpg', w: 1800, h: 2366, alt: 'ROTA website, part 5 of 6' }] },
      { layout: 'full', items: [{ src: '/work/rota/site-6.jpg', w: 1800, h: 1389, alt: 'ROTA website, part 6 of 6' }] }
    ],
  },

  // ───────────── IDENTITY
  {
    slug: 'hoi',
    group: 'identity',
    name: 'Hội',
    kind: 'Board game, identity and packaging',
    year: '2026',
    status: 'live',
    preview: { src: '/work/hoi/brick.jpg', w: 1122, h: 1402, pos: '50% 50%' },
    lede: 'Giao Sắc Văn Kỳ, a Monopoly style board game that lets players own, protect and spread Vietnam\u2019s UNESCO heritage.',
    role: 'Game and brand design, packaging, product photography direction',
    sections: [
      {
        h: 'Idea',
        p: ['Players buy heritage sites instead of streets. The board is two layers: an inner game board and an outer thổ cẩm brocade that folds into a carry bag.'],
      },
      {
        h: 'System',
        p: ['Heritage, spread, challenge, violation and artisan cards, point notes, a nón lá trophy in place of the star, and shoe and nón lá tokens. Three packaging colours: teal, buttercream fog and red.'],
      },
    ],
    plates: [
      [{ src: '/work/hoi/boxes.jpg', w: 2000, h: 1125, alt: 'Three Giao Sắc Văn Kỳ boxes in teal, cream and red' }],
      [
        { src: '/work/hoi/lotus.jpg', w: 1122, h: 1402, alt: 'The board on a red woven mat beside white lotus' },
        { src: '/work/hoi/moto.jpg', w: 1122, h: 1402, alt: 'Board, trophy and thổ cẩm in a bamboo basket on a Honda Dream' },
      ],
      [
        { src: '/work/hoi/boat.jpg', w: 1122, h: 1402, alt: 'Thổ cẩm bundle bag with shoe and hat tokens in a bamboo boat' },
        { src: '/work/hoi/brick.jpg', w: 1122, h: 1402, alt: 'Trophy and tokens on brick pedestals against an orange wall' },
      ],
      [
        { src: '/work/hoi/flatlay.jpg', w: 1122, h: 1402, alt: 'Board and cards on bamboo with lotus leaves, seen from above' },
        { src: '/work/hoi/bag.jpg', w: 1122, h: 1402, alt: 'Thổ cẩm bag, trophy and heritage cards on a grey table' },
      ],
      [
        { src: '/work/hoi/chair.jpg', w: 1122, h: 1402, alt: 'Board propped on a cane chair with tokens and cards' },
        { src: '/work/hoi/board.jpg', w: 1400, h: 1400, alt: 'The flat board design' },
      ],
    ],
    media: [],
  },

  // ───────────── MOTION AND 3D
  {
    slug: 'imapp-cho',
    group: 'motion',
    name: 'Chợ, When Art Is Life',
    kind: 'Projection mapping',
    year: '2025',
    status: 'live',
    preview: { src: '/work/imapp-cho/scene-scholars.jpg', w: 2000, h: 521, pos: '50% 50%' },
    hero: { src: '/work/imapp-cho/hero.jpg', w: 1920, h: 1280, pos: '50% 50%' },
    lede: 'A projection mapping piece for iMapp Bucharest 2025 with The Visual 084 from Vietnam. Shown in the Winners League Showcase, Top 5 finalist.',
    role: 'Visual artist, illustration, animation',
    layout: 'wide',
    sections: [
      { h: 'Idea', p: ['Cho, when art is life: a market on a facade. The river, the boats, the scholars and the vases carry Vietnamese street life onto the Palace of the Parliament in Bucharest.'] },
      { h: 'Show', p: ['The Visual 084 (Vietnam) at iMapp Bucharest 2025, Bucharest, Romania. Winners League Showcase, Top 5 finalist.'] },
    ],
    media: [
      { layout: 'full', items: [
        { src: '/work/imapp-cho/hero.jpg', w: 1920, h: 1280, alt: 'The Cho piece projected on the Palace of the Parliament at night' },
      ] },
      { layout: 'full', items: [
        { src: '/work/imapp-cho/scene-river.jpg', w: 2000, h: 521, alt: 'Mapping scene with the river, boats and market figures' },
      ] },
      { layout: 'full', items: [
        { src: '/work/imapp-cho/scene-scholars.jpg', w: 2000, h: 521, alt: 'Mapping scene with three scholars, dragons and vases' },
      ] },
      { layout: 'row', items: [
        { video: '/work/imapp-cho/clip-1.mp4', poster: '/work/imapp-cho/poster-1.jpg', w: 720, h: 898, alt: 'Showreel clip of the Cho mapping piece', caption: 'Showreel' },
        { video: '/work/imapp-cho/clip-2.mp4', poster: '/work/imapp-cho/poster-2.jpg', w: 720, h: 898, alt: 'Projection clip of the Cho mapping piece', caption: 'On the facade' },
      ] },
    ],
  },
  {
    slug: 'boi',
    group: 'motion',
    name: 'Bội',
    kind: '3D short film',
    year: '2025',
    status: 'live',
    preview: { src: '/work/boi/hero.jpg', w: 1403, h: 789, pos: '50% 50%' },
    lede: 'A 3D short film that brings hát bội, a traditional Vietnamese performing art, into a cosmetics campaign for a younger audience.',
    role: '3D animation',
    link: { label: 'Watch the film on Vimeo', href: 'https://vimeo.com/1041205220' },
    layout: 'wide',
    sections: [
      { h: 'Idea', p: ['Commercial storytelling and cultural heritage in one film, so the campaign also keeps a tradition alive.'] },
    ],
    media: [
      { layout: 'full', items: [{ src: '/work/boi/hero.jpg', w: 1403, h: 789, alt: 'The Bội character in close up, in full stage costume' }] },
      { layout: 'full', items: [{ src: '/work/boi/stage.jpg', w: 2000, h: 1126, alt: 'Close up of the Bội character with a brush and a painted mask' }] },
      {
        layout: 'grid3',
        items: Array.from({ length: 9 }, (_, i) => ({
          src: `/work/boi/frame-${i + 1}.jpg`,
          w: 467,
          h: 263,
          alt: `Film still ${i + 1} of 9`,
        })),
      },
    ],
  },
    {
    slug: 'meo-moc',
    group: 'identity',
    name: 'Meo Moc',
    kind: 'Brand identity for a photo booth',
    year: '2026',
    status: 'live',
    preview: { src: '/work/meo-moc/charms.jpg', w: 1122, h: 1402, pos: '50% 50%' },
    lede: 'A brand identity for Meo Moc, a photo booth where every strip comes with a small cat keychain, built from a winking cat logo and a set of hand drawn mascots.',
    role: 'Brand identity, illustration, brand guidelines',
    layout: 'wide',
    fit: true,
    sections: [
      { h: 'Idea', p: ['A photo booth should feel like a small gift. The logo is a winking cat head with a blocky wordmark, and the hand drawn cats carry the warmth that the logo keeps tidy.'] },
      { h: 'System', p: ['Three main colours (red, cream and brown) with olive, pink, tan and mint as support, three typefaces, and one illustration set that turns into stickers, keychains, cards and bags.'] },
    ],
    media: [
      { layout: 'full', items: [
        { src: '/work/meo-moc/g01.jpg', w: 2000, h: 1125, alt: 'Meo Moc brand guidelines cover' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g03.jpg', w: 2000, h: 1125, alt: 'Primary logo with clear space' },
      ] },
      { layout: 'narrow', items: [
        { src: '/work/meo-moc/keychain.jpg', w: 1122, h: 1402, alt: 'Enamel keychain set on corduroy' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g06.jpg', w: 2000, h: 1125, alt: 'Logo on the six brand backgrounds' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g10.jpg', w: 2000, h: 1125, alt: 'Primary colours' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g12.jpg', w: 2000, h: 1125, alt: 'Colour combinations' },
      ] },
      { layout: 'narrow', items: [
        { src: '/work/meo-moc/tote.jpg', w: 1122, h: 1402, alt: 'Canvas tote bag with the cat illustration and logo label' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g13.jpg', w: 2000, h: 1125, alt: 'Primary typeface, Texturina' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g17.jpg', w: 2000, h: 1125, alt: 'Typography on colour backgrounds' },
      ] },
      { layout: 'full', items: [
        { src: '/work/meo-moc/g18.jpg', w: 2000, h: 1125, alt: 'Hand drawn mascot illustrations' },
      ] },
      { layout: 'narrow', items: [
        { src: '/work/meo-moc/stickers.jpg', w: 1122, h: 1402, alt: 'Die cut stickers on a lamp post' },
      ] },
    ],
  },
{
    slug: 'laman',
    group: 'identity',
    name: "Laman's Con Dao",
    kind: 'Brand identity and packaging',
    year: '2026',
    status: 'live',
    preview: { src: '/work/laman/d2.jpg', w: 1688, h: 2380, pos: '50% 30%' },
    lede: "A brand identity for Laman's Con Dao, a small cafe on the island, carried from the cup to the paper bag to the menu.",
    role: 'Brand identity, packaging, menu design',
    layout: 'wide',
    fit: true,
    sections: [
      { h: 'Idea', p: ['One simple mark and one calm palette, applied to everything a guest touches: the cup, the holder, the cold brew bottle, the bag and the menu. The goal was a cafe that feels local and a little playful without ever feeling busy.'] },
      { h: 'System', p: ['Paper cups in three colourways, a cup holder, a cold brew bottle, a takeaway bag and a two sided menu, all built from the same few shapes so they read as one family.'] },
    ],
    media: [
      { layout: 'full', items: [
        { src: '/work/laman/card.jpg', w: 2000, h: 2000, alt: "Laman's Con Dao brand overview" },
      ] },
      { layout: 'full', items: [
        { src: '/work/laman/a1.jpg', w: 1972, h: 1556, alt: 'Cup holder with the Laman logo' },
      ] },
      { layout: 'grid3', items: [
        { src: '/work/laman/c1.jpg', w: 1456, h: 1814, alt: 'Paper cup, first colourway' },
        { src: '/work/laman/c2.jpg', w: 1451, h: 1814, alt: 'Paper cup, second colourway' },
        { src: '/work/laman/c3.jpg', w: 1451, h: 1814, alt: 'Paper cup, third colourway' },
      ] },
      { layout: 'narrow', items: [
        { src: '/work/laman/d1.jpg', w: 2000, h: 1783, alt: 'Takeaway paper bag in blue' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/laman/e1.jpg', w: 2000, h: 2000, alt: 'Brand applied to a drink' },
        { src: '/work/laman/e2.jpg', w: 2000, h: 2000, alt: 'Glass cup with the logo' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/laman/m1.jpg', w: 2000, h: 2588, alt: 'Menu, front', caption: 'Menu' },
        { src: '/work/laman/m2.jpg', w: 2000, h: 2588, alt: 'Menu, back' },
      ] },
    ],
  },
  {
    slug: 'dermarium',
    group: 'identity',
    name: 'Dermarium',
    kind: 'Campaign visuals',
    year: '2026',
    status: 'live',
    preview: { src: '/work/dermarium/thumb.jpg', w: 818, h: 818, pos: '50% 50%' },
    lede: 'A set of campaign and social visuals for Dermarium, a skincare brand, made to stop the scroll without losing the product.',
    role: 'Art direction, graphic design, photography, retouching',
    layout: 'wide',
    sections: [
      { h: 'Approach', p: ['Skincare feeds start to look the same very fast. Each post here begins from one strong image world, such as a purple desert moon, a chrome headline or a close crop of the bottle, and lets the offer sit on top of it in clear type.'] },
      { h: 'Range', p: ['Sale posts, product stories, wide banners, in square and wide formats, all kept inside one palette so the brand stays recognisable from post to post.'] },
      { h: 'Photography', p: ['I also shoot and retouch photography myself, so a campaign can start at the camera and end in the layout. A few of those frames are at the end.'] },
    ],
    media: [
      { layout: 'full', items: [
        { src: '/work/dermarium/a1.jpg', w: 2000, h: 1125, alt: 'Wide campaign banner' },
      ] },
      { layout: 'row', items: [
        { src: '/work/dermarium/b1.jpg', w: 1875, h: 1875, alt: 'Square campaign post' },
        { src: '/work/dermarium/b2.jpg', w: 1875, h: 1875, alt: 'Square product post' },
      ] },
      { layout: 'full', items: [
        { src: '/work/dermarium/a2.jpg', w: 2000, h: 1128, alt: 'Wide campaign banner' },
      ] },
      { layout: 'row', items: [
        { src: '/work/dermarium/c1.jpg', w: 1875, h: 1875, alt: 'Social post' },
        { src: '/work/dermarium/c2.jpg', w: 1385, h: 1385, alt: 'Social post' },
      ] },
      { layout: 'full', items: [
        { src: '/work/dermarium/a3.jpg', w: 2000, h: 1125, alt: 'Wide campaign banner' },
      ] },
      { layout: 'row', items: [
        { src: '/work/dermarium/d1.jpg', w: 1875, h: 1875, alt: 'Social post' },
        { src: '/work/dermarium/d2.jpg', w: 1875, h: 1875, alt: 'Peel product post' },
      ] },
      { layout: 'full', items: [
        { src: '/work/dermarium/a4.jpg', w: 2000, h: 1126, alt: 'Wide campaign banner' },
      ] },
      { layout: 'row', items: [
        { src: '/work/dermarium/e1.jpg', w: 1875, h: 1875, alt: 'Social post' },
        { src: '/work/dermarium/e2.jpg', w: 1875, h: 1875, alt: 'Social post' },
      ] },
      { layout: 'full', items: [
        { src: '/work/dermarium/a5.jpg', w: 2000, h: 1125, alt: 'Wide campaign banner' },
      ] },
      { layout: 'row', items: [
        { src: '/work/dermarium/f1.jpg', w: 1875, h: 1875, alt: 'Social post' },
        { src: '/work/dermarium/f2.jpg', w: 1385, h: 1385, alt: 'Social post' },
      ] },
      { layout: 'full', items: [
        { src: '/work/dermarium/a6.jpg', w: 2000, h: 1125, alt: 'Wide campaign banner' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/dermarium/ph1.jpg', w: 1743, h: 2400, alt: 'Photograph, retouched', caption: 'Photography and retouching' },
        { src: '/work/dermarium/ph4.jpg', w: 1800, h: 2309, alt: 'Photograph, retouched' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/dermarium/ph2.jpg', w: 1053, h: 1579, alt: 'Photograph, retouched' },
        { src: '/work/dermarium/ph3.jpg', w: 1053, h: 1579, alt: 'Photograph, retouched' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/dermarium/ph5.jpg', w: 1599, h: 2400, alt: 'Photograph, retouched' },
        { src: '/work/dermarium/ph6.jpg', w: 1600, h: 2400, alt: 'Photograph, retouched' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/dermarium/ph7.jpg', w: 1598, h: 2400, alt: 'Photograph, retouched' },
        { src: '/work/dermarium/ph8.jpg', w: 1599, h: 2400, alt: 'Photograph, retouched' },
      ] },
    ],
  },
  {
    slug: 'nutifood-growplus',
    group: 'identity',
    name: 'Nutifood GrowPLUS+',
    kind: 'Social campaign visuals',
    year: '2026',
    status: 'live',
    preview: { src: '/work/nutifood/thumb.jpg', w: 1094, h: 1367, pos: '50% 50%' },
    lede: 'Social posts for Nutifood GrowPLUS+ Digestion (Tieu Hoa): a key visual, a UGC challenge, a winner announcement, a Christmas post and product posts.',
    role: 'Freelance designer at ZEE',
    board: true,
    sections: [
      { h: 'Brief', p: ['The brand look is light blue and white, with yellow only for highlights. Backgrounds stay clean under the headline, and every picture needs depth: near things large and sharp, far things small and soft.'] },
      { h: 'Layout', p: ['Multi-photo posts are split into panels, so each step, prize or message has its own space. Single posts keep one hero and a short headline.'] },
    ],
    opener: { src: '/work/nutifood/kv.jpg', w: 1920, h: 1080, alt: 'Key visual for Nutifood GrowPLUS+ Digestion' },
    media: [
      { layout: 'step', label: 'Product posts', items: [
        { src: '/work/nutifood/weight.jpg', w: 2000, h: 2000, alt: 'Product post with a growth gauge' },
        { src: '/work/nutifood/rock.jpg', w: 2000, h: 2000, alt: 'Product post with a rocking horse' },
        { src: '/work/nutifood/gut.jpg', w: 2000, h: 2000, alt: 'Product post with three panels' },
      ] },
      { layout: 'step', label: 'UGC challenge', items: [
        { src: '/work/nutifood/launch.jpg', w: 2000, h: 2000, alt: 'UGC challenge launch post with three steps and two prizes' },
        { src: '/work/nutifood/sport.jpg', w: 2000, h: 2000, alt: 'Minigame post with three steps to join and two prizes' },
      ] },
      { layout: 'step', label: 'Winner announcement and Christmas', items: [
        { src: '/work/nutifood/winner.jpg', w: 2000, h: 2000, alt: 'Winner announcement post' },
        { src: '/work/nutifood/xmas.jpg', w: 2000, h: 2000, alt: 'Christmas post in four stamp panels' },
      ] },
    ],
  },
  {
    slug: 'vinamilk-green-farm',
    group: 'identity',
    name: 'Vinamilk Green Farm',
    kind: 'Social campaign visuals',
    year: '2026',
    status: 'live',
    preview: { src: '/work/vinamilk/thumb.jpg', w: 2000, h: 2500, pos: '50% 50%' },
    lede: 'Social posts for Vinamilk Green Farm: vote and deal posts, and product posts for the Green Farm Mix yoghurt cups and the high-protein milk.',
    role: 'Freelance designer at ZEE',
    board: true,
    sections: [
      { h: 'Range', p: ['Two sets. The vote and deal posts share one frame in two colourways. The product posts each carry one idea and one headline on a calm colour field, so the pack stays the hero.'] },
    ],
    opener: { src: '/work/vinamilk/open.jpg', w: 2000, h: 1125, alt: 'Green Farm milk and yoghurt in a green gym locker, detail' },
    media: [
      { layout: 'step', label: 'Coffee yoghurt cup', items: [
        { src: '/work/vinamilk/cloche.jpg', w: 2000, h: 2000, alt: 'Product post with a gold serving dome' },
        { src: '/work/vinamilk/granola.jpg', w: 2000, h: 2000, alt: 'Product post about the granola' },
        { src: '/work/vinamilk/coldbrew.jpg', w: 2000, h: 2000, alt: 'Product post with the cup above coffee and chocolate' },
      ] },
      { layout: 'step', label: 'High-protein pair and honey yoghurt cup', items: [
        { src: '/work/vinamilk/locker.jpg', w: 2000, h: 2000, alt: 'Product post with milk and yoghurt in a gym locker' },
        { src: '/work/vinamilk/honey.jpg', w: 2000, h: 1999, alt: 'Product post with three steps to open and eat' },
      ] },
      { layout: 'step', label: 'Vote and deal posts', items: [
        { src: '/work/vinamilk/vote-a.jpg', w: 2000, h: 2000, alt: 'Vote and deal post in cream and brown' },
        { src: '/work/vinamilk/vote-b.jpg', w: 2000, h: 2000, alt: 'Vote and deal post in green' },
      ] },
    ],
  },
  {
    slug: 'closeup-white-now',
    group: 'identity',
    name: 'Closeup White Now',
    kind: 'Social campaign visuals',
    year: '2026',
    status: 'live',
    preview: { src: '/work/closeup/thumb.jpg', w: 2160, h: 2700, pos: '50% 50%' },
    lede: 'Social posts for Closeup White Now: a Pro key visual, product posts, TikTok Shop Brand Fan Day deals and Black Friday combos.',
    role: 'Freelance designer at ZEE',
    board: true,
    sections: [
      { h: 'Range', p: ['Two colour worlds. Brand Fan Day runs on blue night with pearls and ice, and the Pro tube brings a pink and holographic note. Black Friday keeps one deep blue stage with mirror balls and ribbon, so every combo reads as the same sale.'] },
    ],
    opener: { src: '/work/closeup/kv-pro.jpg', w: 1920, h: 1080, alt: 'Key visual for Closeup White Now Pro with three presenters holding the tube' },
    media: [
      { layout: 'step', label: 'One product post, wide and vertical', items: [
        { src: '/work/closeup/tone-h.jpg', w: 3840, h: 2160, alt: 'Wide product post: three times brighter tone after one brush' },
        { src: '/work/closeup/tone-v.jpg', w: 2160, h: 3840, alt: 'Vertical product post: three times brighter tone after one brush' },
      ] },
      { layout: 'step', label: 'Brand Fan Day', items: [
        { src: '/work/closeup/fanday-pink.jpg', w: 1080, h: 1920, alt: 'TikTok Shop Brand Fan Day post for the pink Pro Whitening tube' },
        { src: '/work/closeup/deal-products.jpg', w: 2160, h: 3840, alt: 'Deal post with two tubes, a toothbrush and festive props' },
        { src: '/work/closeup/deal-combo5.jpg', w: 2160, h: 3840, alt: 'Combo post with five Pro Whitening tubes and a free electric toothbrush' },
        { src: '/work/closeup/deal-kol.jpg', w: 2160, h: 3840, alt: 'Deal post with a creator line-up and their live dates' },
      ] },
      { layout: 'step', label: 'Black Friday', items: [
        { src: '/work/closeup/bf-combo4.jpg', w: 2160, h: 3840, alt: 'Black Friday combo of four tubes with a free tote bag' },
        { src: '/work/closeup/bf-combo2.jpg', w: 2160, h: 3840, alt: 'Black Friday combo of two tubes with a free toothbrush and sample' },
        { src: '/work/closeup/bf-live.jpg', w: 2160, h: 3840, alt: 'Black Friday livestream post with a host and two tubes' },
      ] },
    ],
  },
  {
    slug: 'halopet',
    group: 'identity',
    name: 'HaloPet',
    kind: 'Ecommerce web design',
    year: '2026',
    status: 'live',
    preview: { src: '/work/halopet/thumb.jpg', w: 1310, h: 1638, pos: '50% 50%' },
    lede: 'Shopify store design for HaloPet, an Australian online shop for everyday pet grooming, rest and play: home, shop, product, bag, about and guides, on desktop and phone.',
    role: 'UX/UI and web designer',
    board: true,
    link: { href: 'https://halopetshop.com', label: 'Visit site' },
    sections: [
      { h: 'UX focus', p: ['Nobody knows a new shop yet, so every page has to earn trust before it asks for money. The design follows one path, from the first look to the checkout button, and answers each doubt at the point where it comes up.'] },
    ],
    opener: { src: '/work/halopet/hero.jpg', w: 2880, h: 1740, alt: 'HaloPet home page, hero section' },
    media: [
      { layout: 'step', label: '', title: 'The button says what happens next', text: 'A product with one version goes straight to the bag. A product with sizes or styles says Choose options, so the click never surprises anyone. Name, price and button sit in the same place on every card.', items: [
        { src: '/work/halopet/shop.jpg', w: 2880, h: 1830, alt: 'HaloPet shop page with four product cards' },
      ] },
      { layout: 'step', label: '', title: 'Photo on the left, decision on the right', text: 'Price, style, quantity and both buttons are one short column. Add to bag is dark and Buy it now is light, so the main action is clear at a glance.', items: [
        { src: '/work/halopet/product.jpg', w: 2880, h: 1664, alt: 'HaloPet product page' },
      ] },
      { layout: 'step', label: '', title: 'Doubts answered next to the button', text: 'Will I pay for shipping? When will it come? Can I send it back? Can I use my card? The answers sit right under the buttons. Picking a state turns a policy into real dates.', items: [
        { src: '/work/halopet/buy.jpg', w: 1310, h: 1010, alt: 'Product options, buttons, delivery facts and accepted cards', caption: 'Buttons, delivery facts and cards' },
        { src: '/work/halopet/delivery.jpg', w: 1310, h: 1010, alt: 'Delivery estimate for New South Wales with three steps', caption: 'Delivery estimate by state' },
      ] },
      { layout: 'step', label: '', title: 'The buy button never scrolls away', text: 'Product details are long. Once the main buttons leave the screen, a slim bar keeps the name, the price and both buttons within reach.', items: [
        { src: '/work/halopet/sticky.jpg', w: 2880, h: 1436, alt: 'Product details with the buy bar fixed at the bottom' },
      ] },
      { layout: 'step', label: '', title: 'No surprise before checkout', text: 'Quantity and Remove sit on each line, next to the item they change. The summary repeats free shipping, delivery time and returns, and names every way to pay before the shopper commits.', items: [
        { src: '/work/halopet/bag.jpg', w: 2880, h: 1340, alt: 'HaloPet bag page with order summary' },
      ] },
      { layout: 'step', label: '', title: 'The same path on a phone', text: 'Start, look, choose, pay: the order does not change on a small screen. Buttons grow to thumb size and the delivery facts stay beside them.', items: [
        { src: '/work/halopet/m-home.jpg', w: 720, h: 1436, alt: 'HaloPet home page on a phone' },
        { src: '/work/halopet/m-product.jpg', w: 720, h: 1436, alt: 'HaloPet product page on a phone' },
        { src: '/work/halopet/m-buy.jpg', w: 720, h: 1436, alt: 'Buy buttons and delivery facts on a phone' },
        { src: '/work/halopet/m-bag.jpg', w: 720, h: 1436, alt: 'Order summary and checkout button on a phone' },
      ] },
      { layout: 'step', label: '', title: 'Reasons to trust, reasons to return', text: 'About us gives a small shop a face. Tips and guides answer everyday care questions, so a visit is useful even without an order.', items: [
        { src: '/work/halopet/about.jpg', w: 2016, h: 1442, alt: 'HaloPet about page' },
        { src: '/work/halopet/tips.jpg', w: 2016, h: 1442, alt: 'HaloPet tips and guides page' },
      ] },
      { layout: 'page', label: '', title: 'The rest of the home page', text: 'Four products first, then care by need, the story of Pip, the guides and the footer.', items: [
        { src: '/work/halopet/essentials.jpg', w: 2880, h: 1620, alt: 'HaloPet home page, everyday essentials section' },
        { src: '/work/halopet/banner.jpg', w: 2880, h: 1240, alt: 'HaloPet home page, lifestyle banner section' },
        { src: '/work/halopet/story.jpg', w: 2880, h: 660, alt: 'HaloPet home page, story section' },
        { src: '/work/halopet/guides.jpg', w: 2880, h: 1360, alt: 'HaloPet home page, tips and guides section' },
        { src: '/work/halopet/footer.jpg', w: 2880, h: 1179, alt: 'HaloPet home page, footer section' },
      ] },
    ],
  },
  {
    slug: 'fnb-archive',
    group: 'identity',
    name: 'F&B Archive',
    kind: 'Illustration and packaging',
    year: '2025',
    status: 'live',
    preview: { src: '/work/fnb-archive/thumb.jpg', w: 2000, h: 1048, pos: '50% 50%' },
    lede: 'A collection of food and drink work I made for F&B brands: labels, packaging and illustrated pieces, gathered in one place.',
    role: 'Illustration, label and packaging design',
    layout: 'wide',
    sections: [
      { h: 'About', p: ['Cafes and food brands need pictures that taste like something. I draw the scene first, then build the label or the pack around it, so the illustration does most of the talking.'] },
    ],
    media: [
      { layout: 'full', items: [
        { src: '/work/fnb-archive/thumb.jpg', w: 2000, h: 1048, alt: 'Matcha label illustration in black and white' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/fnb-archive/a1.jpg', w: 2000, h: 2500, alt: 'F&B artwork' },
        { src: '/work/fnb-archive/a2.jpg', w: 1951, h: 2600, alt: 'F&B artwork' },
      ] },
      { layout: 'row', pad: true, items: [
        { src: '/work/fnb-archive/b1.jpg', w: 2000, h: 2500, alt: 'F&B artwork' },
        { src: '/work/fnb-archive/b2.jpg', w: 1950, h: 2600, alt: 'F&B artwork' },
      ] },
      { layout: 'narrow', items: [
        { src: '/work/fnb-archive/c1.jpg', w: 2000, h: 2500, alt: 'Paper cup artwork' },
      ] },
    ],
  },
  {
    slug: 'yi-fat-tea',
    group: 'motion',
    name: 'Yi Fat Tea Merchant',
    kind: '3D short film',
    year: '2025',
    status: 'live',
    preview: { src: '/work/yifat/a1.jpg', w: 2000, h: 2000, pos: '50% 50%' },
    lede: 'A 3D recreation of Yi Fat Tea Merchant, a traditional tea and coffee shop, built from the real storefront down to the tins, the red paper and the plastic chairs.',
    role: '3D modelling, lighting, animation',
    link: { label: 'Watch the film on Vimeo', href: 'https://vimeo.com/1010516329' },
    layout: 'wide',
    fit: true,
    sections: [
      { h: 'Idea', p: ['I rebuilt the shop as a cutaway room so every detail can be seen in one view: the worn walls, the stacked tins, the altar corner and the warm light.'] },
      { h: 'Process', p: ['Modelled, textured and lit in 3D from photographs of the real shop, which sits at the end for comparison.'] },
    ],
    media: [
      { layout: 'fit', items: [{ src: '/work/yifat/a1.jpg', w: 2000, h: 2000, alt: 'Isometric cutaway of the tea shop interior' }] },
      { layout: 'fit', items: [{ src: '/work/yifat/b1.jpg', w: 1950, h: 1952, alt: 'Stacked tins and boxes on the shelves' }] },
      { layout: 'fit', items: [{ src: '/work/yifat/b2.jpg', w: 1950, h: 1952, alt: 'Close up of the altar corner with incense and blue and white vases' }] },
      { layout: 'fit', items: [{ src: '/work/yifat/a2.jpg', w: 2000, h: 600, alt: 'The real shop front with its owner at the door', caption: 'The real shop' }] },
    ],
  },
  {
    slug: 'illustration',
    group: 'motion',
    name: 'Illustrations',
    kind: 'Personal work',
    year: 'Ongoing',
    status: 'live',
    preview: { src: '/work/illustration/be-water.jpg', w: 1838, h: 2600, pos: '50% 40%' },
    lede: 'The drawings I make for myself, outside of briefs.',
    role: 'Illustration',
    layout: 'wide',
    fit: true,
    sections: [
      { h: 'About', p: ['I am an illustrator at heart. I love surrealism and I love colour at full volume, and this is where my imagination runs without a client. Drawing is how I say what I feel, so most of these start as a mood and end as a picture.'] },
      { h: 'Why it is here', p: ['It sits next to my commercial design on purpose. The same eye is behind both, and this is the side of it that plays.'] },
    ],
    media: [
      { layout: 'fit', items: [
        { src: '/work/illustration/be-water.jpg', w: 1838, h: 2600, alt: 'Be Water My Friend, illustration', caption: 'Be Water My Friend' },
      ] },
      { layout: 'fit', items: [
        { src: '/work/illustration/mary.jpg', w: 2000, h: 1048, alt: 'Mother Mary, illustration' },
      ] },
      { layout: 'fit', items: [{ src: '/work/illustration/p1.jpg', w: 2000, h: 2500, alt: 'Surreal portrait illustration' }] },
      { layout: 'fit', items: [{ src: '/work/illustration/p2.jpg', w: 2000, h: 2500, alt: 'Surreal portrait illustration' }] },
      { layout: 'fit', items: [
        { src: '/work/illustration/p3.jpg', w: 1838, h: 2600, alt: 'Illustration' },
      ] },
      { layout: 'fit', items: [
        { src: '/work/illustration/dragons.jpg', w: 2000, h: 800, alt: 'Dragons, illustration' },
      ] },
    ],
  },
]

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))
