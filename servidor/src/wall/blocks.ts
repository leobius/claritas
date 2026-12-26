import type { Block } from '../../../src/cloud/contract'
import { readJson } from '../http/body'
import { ApiError } from '../http/errors'
import { done, ok, type PersonVisit } from '../http/visit'
import { requireOthers } from './target'

const MAX_BLOCKS = 500

interface BlockRow {
  readonly id: string
  readonly name: string | null
  readonly created_at: number
}

export async function listBlocks({ env, person }: PersonVisit): Promise<Response> {
  const { results } = await env.DB.prepare(
    `SELECT b.id, b.created_at, p.name
     FROM blocks b LEFT JOIN people p ON p.id = b.blocked_id
     WHERE b.person_id = ? ORDER BY b.created_at DESC LIMIT ?`,
  ).bind(person.id, MAX_BLOCKS).all<BlockRow>()
  const blocks: readonly Block[] = results.map((row) => ({ id: row.id, nome: row.name, desde: new Date(row.created_at).toISOString() }))
  return ok(blocks)
}

export async function block({ env, request, person, now }: PersonVisit): Promise<Response> {
  const target = await requireOthers(env.DB, person, await readJson(request))
  const [column, blocked] = target.isAnonymous ? ['intention_id', target.intentionId] : ['blocked_id', target.personId]
  await env.DB.prepare(`INSERT INTO blocks (id, person_id, ${column}, created_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING`)
    .bind(crypto.randomUUID(), person.id, blocked, now.getTime())
    .run()
  return done()
}

export async function unblock({ env, params, person }: PersonVisit): Promise<Response> {
  const { meta } = await env.DB.prepare('DELETE FROM blocks WHERE id = ? AND person_id = ?').bind(params.id, person.id).run()
  if (meta.changes === 0) throw new ApiError('nao-encontrado')
  return done()
}
