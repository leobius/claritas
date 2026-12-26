import type { Env } from '../env'
import type { Person } from './person'

const HMAC = { name: 'HMAC', hash: 'SHA-256' }

const TOMBSTONE_MS = 3_600_000

export function tombstoneStart(now: Date): number {
  return now.getTime() - TOMBSTONE_MS
}

export async function hmacOf(kind: 'uid' | 'email', value: string, secret: string | undefined): Promise<string> {
  if (!secret) throw new Error('Falta o segredo UID_HMAC_KEY')
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), HMAC, false, ['sign'])
  const code = await crypto.subtle.sign(HMAC.name, key, encoder.encode(`${kind}:${value}`))
  return new Uint8Array(code).toBase64({ alphabet: 'base64url', omitPadding: true })
}

export async function hasTombstone(db: D1Database, uidHmac: string, now: Date): Promise<boolean> {
  const row = await db.prepare('SELECT 1 FROM marks WHERE uid_hmac = ? AND deleted_at > ?').bind(uidHmac, tombstoneStart(now)).first()
  return row !== null
}

export async function emailHmacOf(email: string | null, secret: string | undefined): Promise<string | null> {
  return email === null ? null : hmacOf('email', email.toLowerCase().replace(/\s/gu, ''), secret)
}

export async function rememberEmail(env: Env, person: Person, email: string | null): Promise<void> {
  const emailHmac = await emailHmacOf(email, env.UID_HMAC_KEY)
  await env.DB.prepare('UPDATE marks SET email_hmac = ?2 WHERE uid_hmac = ?1 AND suspended_at IS NOT NULL AND email_hmac IS NULL')
    .bind(person.uidHmac, emailHmac)
    .run()
}
