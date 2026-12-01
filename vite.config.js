import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The security headers live in vercel.json (production). `npm run preview` sends the same ones, so
// a production build can be checked locally against the real Content-Security-Policy. The dev
// server does not: hot reload needs inline scripts and styles.
const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'))
const securityHeaders = Object.fromEntries(
  vercel.headers.flatMap((rule) => rule.headers).map(({ key, value }) => [key, value]),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    headers: securityHeaders,
  },
})
