import { INTENTION_LIFE_DAYS } from '../../../src/cloud/contract'

const DAY_MS = 86_400_000

export function lifeStart(now: Date): number {
  return now.getTime() - INTENTION_LIFE_DAYS * DAY_MS
}

export function endOf(createdAt: number): string {
  return new Date(createdAt + INTENTION_LIFE_DAYS * DAY_MS).toISOString()
}

export const COMMENT_IS_NAMELESS = '(i.is_anonymous = 1 AND i.person_id = c.person_id)'

export const INTENTION_IS_VISIBLE = `
  i.created_at > ?2
  AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.person_id = ?1 AND b.blocked_id = i.person_id AND i.is_anonymous = 0)
  AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.person_id = i.person_id AND b.blocked_id = ?1 AND i.is_anonymous = 0)
  AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.intention_id = i.id AND b.person_id = ?1)
  AND NOT EXISTS (SELECT 1 FROM reports r WHERE r.intention_id = i.id AND r.person_id = ?1)`

export const COMMENT_IS_VISIBLE = `
  NOT EXISTS (SELECT 1 FROM blocks b WHERE b.person_id = ?1 AND b.blocked_id = c.person_id AND NOT ${COMMENT_IS_NAMELESS})
  AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.person_id = c.person_id AND b.blocked_id = ?1 AND NOT ${COMMENT_IS_NAMELESS})
  AND NOT EXISTS (SELECT 1 FROM reports r WHERE r.comment_id = c.id AND r.person_id = ?1)`
