import { readFileSync } from 'node:fs'
import process from "node:process"
import { portfolioSeo } from "./scripts/seo.js"
import coding from './api/coding.js'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'


function attachCoding(server) {
  server.middlewares.use('/api/coding', coding)
  // Only the homepage is a route. Hash links stay on that document.
  server.middlewares.use((req, res, next) => {
    const path = req.url.split('?')[0]
    if (!req.headers.accept?.includes('text/html') ||
        ['/', '/index.html', '/404.html'].includes(path) ||
        /^\/(?:@|api\/|assets\/|src\/|node_modules\/)/.test(path) ||
        /\.(?:pdf|png|jpe?g|webp|avif|css|js|xml|svg|txt)$/i.test(path)) return next()
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(readFileSync('public/404.html'))
  })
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
