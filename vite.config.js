import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// INLINE=1 embeds every picture and the font in the bundle, for previews that serve one page only.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 4173 },
  build: { assetsInlineLimit: process.env.INLINE ? 100_000_000 : 4096 },
})
