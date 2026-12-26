import { LIMITS } from '../../../src/cloud/contract'
import { ApiError } from '../http/errors'
import { dayIn } from './calendar'
import type { Person } from './person'

const PER_DAY = { intentions_today: LIMITS.intencoesPorDia, comments_today: LIMITS.comentariosPorDia, writes_today: LIMITS.gravacoesPorDia } as const

type Counter = keyof typeof PER_DAY

const COUNTERS = Object.keys(PER_DAY) as readonly Counter[]

export async function spendDaily(db: D1Database, person: Person, counter: Counter, now: Date): Promise<void> {
  const spent = COUNTERS.map((column) => Number(column === counter))
  const sums = COUNTERS.map((column, index) => `${column} = (CASE WHEN usage_day = ?2 THEN ${column} ELSE 0 END) + ${spent[index]}`)
  const { meta } = await db
    .prepare(
      `INSERT INTO marks (uid_hmac, usage_day, ${COUNTERS.join(', ')}) VALUES (?1, ?2, ${spent.join(', ')})
       ON CONFLICT (uid_hmac) DO UPDATE SET ${sums.join(', ')}, usage_day = ?2 WHERE usage_day <> ?2 OR ${counter} < ?3`,
    )
    .bind(person.uidHmac, dayIn(now), PER_DAY[counter])
    .run()
  if (meta.changes === 0) throw new ApiError('muitos-pedidos')
}
