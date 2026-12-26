export interface Env {
  readonly DB: D1Database
  readonly RATE_LIMITER: RateLimit
  readonly WRITE_LIMITER: RateLimit
  readonly FIREBASE_PROJECT_ID: string
  readonly FIREBASE_WEB_API_KEY: string
  readonly MAX_NEW_PEOPLE_PER_DAY: number | string
  readonly DEV_ORIGINS?: string
  readonly MODERATOR_UIDS?: string
  readonly UID_HMAC_KEY?: string
}

export function listFrom(value: string | undefined): readonly string[] {
  return (value ?? '').split(/[\s,]+/).filter(Boolean)
}
