import { dayIn } from './people/calendar'
import { tombstoneStart } from './people/marks'
import { lifeStart } from './wall/visibility'

export async function sweep(db: D1Database, now: Date): Promise<void> {
  const [today, deletedBefore] = [dayIn(now), tombstoneStart(now)]
  const isPast = 'usage_day < ?1 AND (deleted_at IS NULL OR deleted_at <= ?2)'
  await db.batch([
    db.prepare('DELETE FROM intentions WHERE created_at <= ?').bind(lifeStart(now)),
    db.prepare(`DELETE FROM marks WHERE suspended_at IS NULL AND ${isPast}`).bind(today, deletedBefore),
    db.prepare(
      `UPDATE marks SET deleted_at = NULL, usage_day = '', intentions_today = 0, comments_today = 0, writes_today = 0
       WHERE (usage_day <> '' OR deleted_at IS NOT NULL) AND ${isPast}`,
    ).bind(today, deletedBefore),
    db.prepare('DELETE FROM daily_totals WHERE day < ?').bind(today),
  ])
}
