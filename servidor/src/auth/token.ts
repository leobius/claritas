import { ApiError } from '../http/errors'
import type { FindKey } from './keys'

const CLOCK_SKEW_SECONDS = 30
const MAX_UID_LENGTH = 128
const PROVIDERS: readonly unknown[] = ['google.com', 'password']
const BEARER = /^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/

type Fields = Readonly<Record<string, unknown>>

interface Token {
  readonly header: Fields
  readonly claims: Fields
  readonly signed: string
  readonly signature: Uint8Array
}

export interface Login {
  readonly uid: string
  readonly email: string | null
  readonly isEmailVerified: boolean
}

export async function loginFrom(authorization: string | null, projectId: string, now: Date, findKey: FindKey): Promise<Login> {
  const { header, claims, signed, signature } = parseToken(authorization)
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') throw new ApiError('sem-conta')
  if (!isForUs(claims, projectId) || !isOnTime(claims, now.getTime() / 1000)) throw new ApiError('sem-conta')
  const key = await findKey(header.kid, now)
  const isSigned = key !== null && (await crypto.subtle.verify(key.algorithm.name, key, signature, new TextEncoder().encode(signed)))
  if (!isSigned) throw new ApiError('sem-conta')
  return { uid: claims.sub as string, email: typeof claims.email === 'string' ? claims.email : null, isEmailVerified: claims.email_verified === true }
}

function parseToken(authorization: string | null): Token {
  const [, header = '', payload = '', signature = ''] = BEARER.exec(authorization ?? '') ?? []
  try {
    return { header: decode(header), claims: decode(payload), signed: `${header}.${payload}`, signature: bytesFrom(signature) }
  } catch {
    throw new ApiError('sem-conta')
  }
}

function decode(part: string): Fields {
  return Object(JSON.parse(new TextDecoder().decode(bytesFrom(part))))
}

function bytesFrom(part: string): Uint8Array {
  return Uint8Array.fromBase64(part, { alphabet: 'base64url' })
}

function isForUs({ iss, aud, sub, firebase }: Fields, projectId: string): boolean {
  const hasUid = typeof sub === 'string' && sub.length > 0 && sub.length <= MAX_UID_LENGTH
  const isFromApp = PROVIDERS.includes(Object(firebase).sign_in_provider)
  return hasUid && isFromApp && aud === projectId && iss === `https://securetoken.google.com/${projectId}`
}

function isOnTime({ exp, iat, auth_time }: Fields, now: number): boolean {
  const isPast = (value: unknown) => typeof value === 'number' && value <= now + CLOCK_SKEW_SECONDS
  return typeof exp === 'number' && exp > now && isPast(iat) && isPast(auth_time)
}
