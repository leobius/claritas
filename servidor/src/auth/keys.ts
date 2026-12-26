const KEYS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
const ALGORITHM = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }

interface KeyRing {
  readonly keys: ReadonlyMap<string, CryptoKey>
  readonly freshUntil: number
}

type GoogleKey = JsonWebKey & { readonly kid: string }

export type FindKey = (kid: string, now: Date) => Promise<CryptoKey | null>

export function createKeyFinder(): FindKey {
  let ring: KeyRing | null = null
  return async (kid, now) => {
    if (ring === null || ring.freshUntil <= now.getTime()) ring = await fetchKeys(now)
    return ring.keys.get(kid) ?? null
  }
}

async function fetchKeys(now: Date): Promise<KeyRing> {
  const reply = await fetch(KEYS_URL)
  if (!reply.ok) throw new Error(`Chaves do Google indisponíveis: ${reply.status}`)
  const { keys } = await reply.json<{ readonly keys: readonly GoogleKey[] }>()
  const entries = await Promise.all(keys.map(async (key) => [key.kid, await importKey(key)] as const))
  return { keys: new Map(entries), freshUntil: now.getTime() + secondsFresh(reply.headers) * 1000 }
}

function importKey(key: GoogleKey): Promise<CryptoKey> {
  return crypto.subtle.importKey('jwk', key, ALGORITHM, false, ['verify'])
}

function secondsFresh(headers: Headers): number {
  const maxAge = Number(/max-age=(\d+)/.exec(headers.get('Cache-Control') ?? '')?.[1] ?? 0)
  return Math.max(0, maxAge - Number(headers.get('Age') ?? 0))
}
