export const PROJECT = 'claritas-teste'
const KID = 'chave-de-teste'
const RSA = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }

const google = (await crypto.subtle.generateKey(RSA, true, ['sign', 'verify'])) as CryptoKeyPair
const impostor = (await crypto.subtle.generateKey(RSA, true, ['sign', 'verify'])) as CryptoKeyPair
const publicJwk = (await crypto.subtle.exportKey('jwk', google.publicKey)) as JsonWebKey

export function googleKeysReply(): Response {
  return Response.json({ keys: [{ ...publicJwk, kid: KID, use: 'sig' }] }, { headers: { 'Cache-Control': 'public, max-age=3600', Age: '600' } })
}

export interface TokenChange {
  readonly header?: Readonly<Record<string, unknown>>
  readonly claims?: Readonly<Record<string, unknown>>
  readonly isForged?: boolean
}

export async function tokenFor(uid: string, { header, claims, isForged = false }: TokenChange = {}): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const content = [
    encode({ alg: 'RS256', kid: KID, typ: 'JWT', ...header }),
    encode({ iss: `https://securetoken.google.com/${PROJECT}`, aud: PROJECT, sub: uid, iat: now - 60, auth_time: now - 60, exp: now + 3540, email: `${uid}@exemplo.com`, email_verified: true, firebase: { sign_in_provider: 'password' }, ...claims }),
  ].join('.')
  const { privateKey } = isForged ? impostor : google
  const signature = await crypto.subtle.sign(RSA.name, privateKey, new TextEncoder().encode(content))
  return `${content}.${new Uint8Array(signature).toBase64({ alphabet: 'base64url', omitPadding: true })}`
}

function encode(value: unknown): string {
  return new TextEncoder().encode(JSON.stringify(value)).toBase64({ alphabet: 'base64url', omitPadding: true })
}
