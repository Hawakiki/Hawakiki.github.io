import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// 98.css ships `@media (not(hover))`, which the production CSS minifier
// (lightningcss) rejects. Rewrite it to the valid `(not (hover))`.
function fix98css(): Plugin {
  return {
    name: 'fix-98css-media-query',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('98.css/dist/98.css')) return
      return code.replaceAll('(not(hover))', '(not (hover))')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [fix98css(), react()],
})
