import type { Reported, ReportReason, ReportTarget } from '../../../src/cloud/contract'
import { readJson } from '../http/body'
import { ApiError } from '../http/errors'
import { done, ok, type PersonVisit } from '../http/visit'
import { type Target, targetFrom } from './target'
import { COMMENT_IS_NAMELESS } from './visibility'

const MAX_REPORTED = 100
const TABLE_OF = { intencao: 'intentions', comentario: 'comments' } as const
const IS_ANONYMOUS = {
  intencao: 't.is_anonymous',
  comentario: 'EXISTS (SELECT 1 FROM intentions i WHERE i.id = t.intention_id AND i.person_id = t.person_id AND i.is_anonymous = 1)',
} as const
const COLUMN_OF = { intencao: 'intention_id', comentario: 'comment_id' } as const

interface ReportedRow {
  readonly kind: ReportTarget
  readonly id: string
  readonly text: string
  readonly person_id: string
  readonly name: string
  readonly anonymous: number
  readonly created_at: number
  readonly reports: number
  readonly reasons: string
  readonly notes: string
}

const openReportsOf = (kind: ReportTarget) => `
  SELECT '${kind}' AS kind, t.id, t.text, t.person_id, p.name, ${IS_ANONYMOUS[kind]} AS anonymous, t.created_at AS created_at, COUNT(*) AS reports,
    MAX(r.reason = 'perigo') AS is_urgent,
    group_concat(DISTINCT r.reason) AS reasons, json_group_array(r.note) FILTER (WHERE r.note IS NOT NULL) AS notes
  FROM reports r JOIN ${TABLE_OF[kind]} t ON t.id = r.${COLUMN_OF[kind]} JOIN people p ON p.id = t.person_id
  WHERE r.archived_at IS NULL GROUP BY t.id`

export async function listReported({ env }: PersonVisit): Promise<Response> {
  const sql = `${openReportsOf('intencao')} UNION ALL ${openReportsOf('comentario')} ORDER BY is_urgent DESC, reports DESC, created_at DESC LIMIT ?`
  const { results } = await env.DB.prepare(sql).bind(MAX_REPORTED).all<ReportedRow>()
  return ok(results.map(toReported))
}

export async function moderate({ env, request, now }: PersonVisit): Promise<Response> {
  const input = await readJson(request)
  const decide = DECISIONS.get(input.decisao)
  if (!decide) throw new ApiError('texto-invalido')
  await decide(env.DB, await targetFrom(env.DB, input), now)
  return done()
}

type Decide = (db: D1Database, target: Target, now: Date) => Promise<unknown>

const keep: Decide = (db, { kind, id }, now) =>
  db.prepare(`UPDATE reports SET archived_at = ? WHERE ${COLUMN_OF[kind]} = ? AND archived_at IS NULL`).bind(now.getTime(), id).run()

const remove: Decide = (db, { kind, id }) => db.prepare(`DELETE FROM ${TABLE_OF[kind]} WHERE id = ?`).bind(id).run()

const suspend: Decide = (db, target, now) =>
  db.batch([
    db.prepare(
      `INSERT INTO marks (uid_hmac, suspended_at) SELECT uid_hmac, ?1 FROM people WHERE id = ?2
       ON CONFLICT (uid_hmac) DO UPDATE SET suspended_at = COALESCE(suspended_at, excluded.suspended_at)`,
    ).bind(now.getTime(), target.personId),
    db.prepare(`DELETE FROM ${TABLE_OF[target.kind]} WHERE id = ?`).bind(target.id),
    db.prepare(
      `DELETE FROM comments AS c WHERE c.person_id = ?
       AND NOT EXISTS (SELECT 1 FROM intentions i WHERE i.id = c.intention_id AND ${COMMENT_IS_NAMELESS})`,
    ).bind(target.personId),
    db.prepare('DELETE FROM intentions WHERE person_id = ? AND is_anonymous = 0').bind(target.personId),
  ])

const DECISIONS = new Map<unknown, Decide>([['manter', keep], ['apagar', remove], ['suspender', suspend]])

function toReported(row: ReportedRow): Reported {
  return {
    alvo: row.kind,
    id: row.id,
    texto: row.text,
    autorId: row.person_id,
    autorNome: row.name,
    semNome: row.anonymous === 1,
    criadaEm: new Date(row.created_at).toISOString(),
    denuncias: row.reports,
    razoes: row.reasons.split(',') as ReportReason[],
    motivos: JSON.parse(row.notes) as string[],
  }
}
