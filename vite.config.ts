import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import app from './package.json' with { type: 'json' }
import { readConfig } from './src/cloud/config.ts'

const SIMULATED = 'simulada'

const FIREBASE_HOSTS = ['https://identitytoolkit.googleapis.com', 'https://securetoken.googleapis.com']

function cloudHosts(mode: string): readonly string[] {
  const config = mode === SIMULATED ? null : readConfig(loadEnv(mode, process.cwd()))
  return config ? [new URL(config.apiUrl).origin, ...FIREBASE_HOSTS] : []
}

const { VITE_AUDIO_URL } = loadEnv('production', process.cwd(), 'VITE_')
const AUDIO_HOST = VITE_AUDIO_URL ? ` ${new URL(VITE_AUDIO_URL).origin}` : ''

const policyFor = (mode: string) => [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  `media-src 'self' blob:${AUDIO_HOST}`,
  "font-src 'self' data:",
  ["connect-src 'self' data: blob:", ...cloudHosts(mode)].join(' '),
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

const contentPolicy = (mode: string): Plugin => ({
  name: 'content-policy',
  apply: 'build',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policyFor(mode) }, injectTo: 'head-prepend' }],
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), contentPolicy(mode)],
  define: { __APP_VERSION__: JSON.stringify(app.version) },
  assetsInclude: ['**/*.bin'],
  build: { outDir: mode === SIMULATED ? 'dist-simulada' : 'dist' },
}))
