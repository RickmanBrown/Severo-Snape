import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Regras de segurança gravadas no index.html do site publicado (só no build:
// o modo de desenvolvimento precisa de scripts que estas regras bloqueariam).
// upgrade-insecure-requests faz o navegador trocar qualquer http:// por https://.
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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), segurancaNoBuild],
})
