import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Serve the Decap CMS dashboard (public/admin/index.html) at /admin/ (and redirect /admin to it)
// instead of letting the SPA fallback hand it to React Router's 404 page.
const adminRoute = () => {
  const rewrite = (req, res, next) => {
    if (/^\/admin(\?.*)?$/.test(req.url)) {
      res.statusCode = 301
      res.setHeader('Location', '/admin/')
      return res.end()
    }
    if (/^\/admin\/(\?.*)?$/.test(req.url)) req.url = '/admin/index.html'
    next()
  }
  return {
    name: 'decap-admin-route',
    // braces matter: returning middlewares.use() would be treated by Vite as a "post" hook
    configureServer(server) { server.middlewares.use(rewrite) },
    configurePreviewServer(server) { server.middlewares.use(rewrite) },
  }
}

export default defineConfig({
  plugins: [react(), adminRoute()],
})
