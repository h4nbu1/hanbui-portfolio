// Every picture is bundled, so the same build works on a server, in a folder and inside a preview.
const files = import.meta.glob('./images/**/*.{jpg,jpeg,png,webp,svg}', { eager: true, import: 'default'})
const videos = import.meta.glob('./images/**/*.mp4', { eager: true, import: 'default'})
export const asset = (p) => files['./images' + p] || videos['./images' + p] || p
