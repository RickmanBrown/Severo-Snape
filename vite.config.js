import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const politicaDeSeguranca = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

const segurancaNoBuild = {
  name: 'seguranca-no-build',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: politicaDeSeguranca }, injectTo: 'head-prepend' },
  ],
}

export default defineConfig({
  plugins: [react(), segurancaNoBuild],
})
