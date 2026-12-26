import type { D1Migration } from 'cloudflare:test'
import type { Env as ServerEnv } from '../../src/env'

declare global {
  namespace Cloudflare {
    interface Env extends ServerEnv {
      readonly TEST_MIGRATIONS: D1Migration[]
    }
  }
}
