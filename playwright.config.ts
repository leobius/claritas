import { existsSync } from 'node:fs'
import { defineConfig } from '@playwright/test'

const PORT = 4199
const CLOUD_PORT = 4200

const CLOUD_BUILD = existsSync('dist-simulada') ? '' : 'npx vite build --mode simulada --outDir dist-simulada --logLevel error && '

export default defineConfig({
  testDir: 'e2e',
  outputDir: 'node_modules/.tmp/e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 20_000,
  expect: { timeout: 4_000 },
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'line',
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 360, height: 740 },
    isMobile: true,
    hasTouch: true,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    reducedMotion: 'reduce',
    actionTimeout: 5_000,
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'app', testMatch: '*.e2e.ts', testIgnore: 'nuvem/**' },
    { name: 'nuvem', testMatch: 'nuvem/*.e2e.ts', use: { baseURL: `http://localhost:${CLOUD_PORT}` } },
  ],
  webServer: [
    { command: `npx vite preview --port ${PORT} --strictPort`, port: PORT, reuseExistingServer: !process.env.CI },
    { command: `${CLOUD_BUILD}npx vite preview --mode simulada --outDir dist-simulada --port ${CLOUD_PORT} --strictPort`, port: CLOUD_PORT, timeout: 180_000, reuseExistingServer: !process.env.CI },
  ],
})
