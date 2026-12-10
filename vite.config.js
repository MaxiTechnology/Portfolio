import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import pageHtml from './scripts/pageHtml.js'

// https://vite.dev/config/
export default defineConfig({
  define: {
    'import.meta.env.HAS_APPROVED_CV': existsSync('public/documents/Maxwell_Tawiah_CV.pdf'),
  },
  plugins: [react(), pageHtml()],
})
