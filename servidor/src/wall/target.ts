import type { ReportTarget } from '../../../src/cloud/contract'
import type { JsonObject } from '../http/body'
import { ApiError } from '../http/errors'
import type { Person } from '../people/person'
import { COMMENT_IS_NAMELESS } from './visibility'

export interface Target {
  readonly kind: ReportTarget
  readonly id: string
  readonly intentionId: string
  readonly personId: string
  readonly isAnonymous: boolean
}

interface TargetRow {
  readonly id: string
  readonly intention_id: string
  readonly person_id: string
  readonly is_anonymous: number
}

const SQL: Readonly<Record<ReportTarget, string>> = {
  intencao: 'SELECT id, id AS intention_id, person_id, is_anonymous FROM intentions WHERE id = ?',
  comentario: `SELECT c.id, c.intention_id, c.person_id, ${COMMENT_IS_NAMELESS} AS is_anonymous
    FROM comments c JOIN intentions i ON i.id = c.intention_id WHERE c.id = ?`,
}

export async function findTarget(db: D1Database, kind: ReportTarget, id: unknown): Promise<Target> {
  const row = typeof id === 'string' ? await db.prepare(SQL[kind]).bind(id).first<TargetRow>() : null
  if (row === null) throw new ApiError('nao-encontrado')
  return { kind, id: row.id, intentionId: row.intention_id, personId: row.person_id, isAnonymous: row.is_anonymous === 1 }
}

export function targetFrom(db: D1Database, { alvo, id }: JsonObject): Promise<Target> {
  if (alvo !== 'intencao' && alvo !== 'comentario') throw new ApiError('texto-invalido')
  return findTarget(db, alvo, id)
}

export async function requireOwn(db: D1Database, person: Person, kind: ReportTarget, id: unknown): Promise<Target> {
  const target = await findTarget(db, kind, id)
  if (target.personId !== person.id && !person.isModerator) throw new ApiError('sem-permissao')
  return target
}

export async function requireOthers(db: D1Database, person: Person, input: JsonObject): Promise<Target> {
  const target = await targetFrom(db, input)
  if (target.personId === person.id) throw new ApiError('sem-permissao')
  return target
}
