import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(CustomEase)

// Curves and timings read from the production bundle of the reference site
// (readable/CDDUvVXK.js: pageSpread, durations 1.3 / 1.3 / 1.2; readable/BiSWKqUp.js: h2wMorph).
CustomEase.create('pageSpread', '0.46, 0, 0.09, 0.99')
CustomEase.create('h2wMorph', '0.46, 0, 0.09, 1')

export const SPREAD = [0.46, 0, 0.09, 0.99] // same curve for CSS and the motion library
export const T_PHASE = 1.3
export const T_TITLE = 1.2
export const T_MORPH = 1.26

// Where the gallery was left, shared so a menu preview can show the page as it is.
export const shared = { pos: 0 }

export { gsap }
