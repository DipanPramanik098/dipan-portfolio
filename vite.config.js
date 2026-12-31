import process from "node:process"
import { portfolioSeo } from "./scripts/seo.js"
import coding from './api/coding.js'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'


function attachCoding(server) {
  server.middlewares.use('/api/coding', coding)
}
const codingPlugin = {
  name: 'portfolio-coding',
  configureServer: attachCoding,
  configurePreviewServer: attachCoding,
}

export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [portfolioSeo(process.env), codingPlugin, react(), tailwindcss()],
})
