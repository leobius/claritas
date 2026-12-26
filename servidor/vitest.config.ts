import { fileURLToPath } from 'node:url'
import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vitest/config'

const MIGRATIONS = fileURLToPath(new URL('./migrations', import.meta.url))

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [
    cloudflareTest(async () => ({
      remoteBindings: false,
      wrangler: { configPath: './wrangler.toml' },
      miniflare: {
        bindings: {
          TEST_MIGRATIONS: await readD1Migrations(MIGRATIONS),
          FIREBASE_PROJECT_ID: 'claritas-teste',
          FIREBASE_WEB_API_KEY: 'chave-de-teste',
          UID_HMAC_KEY: 'segredo-de-teste',
          DEV_ORIGINS: 'http://localhost:5173',
          MODERATOR_UIDS: 'uid-de-quem-modera, uid-de-outra-que-modera',
        },
      },
    })),
  ],
  test: {
    include: ['test/**/*.teste.ts'],
    setupFiles: ['test/apoio/preparar.ts'],
  },
})
