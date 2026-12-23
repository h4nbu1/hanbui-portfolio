// Every picture is bundled, so the same build works on a server, in a folder and inside a preview.
// Data names pictures as .jpg; most are stored as .webp, which is lighter at the same sharpness.
const files = import.meta.glob('./images/**/*.{jpg,jpeg,png,webp,svg}', { eager: true, import: 'default'})
const videos = import.meta.glob('./images/**/*.mp4', { eager: true, import: 'default'})
export const asset = (p) => {
  const k = './images' + p
  return files[k] || files[k.replace(/\.jpe?g$/, '.webp')] || videos[k] || p
}
// light copies for the cards and the opening tiles, made at the size they are shown (twice that for sharp screens)
export const small = (p) => files['./images/small' + p.replace(/\.\w+$/, '.webp')] || asset(p)
