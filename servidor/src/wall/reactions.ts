import type { ReactionCount } from '../../../src/cloud/contract'
import { ok, type PersonVisit } from '../http/visit'
import { findIntention } from './intentions'

export function addReaction(visit: PersonVisit): Promise<Response> {
  return react(visit, 'INSERT OR IGNORE INTO reactions (intention_id, person_id, kind) VALUES (?, ?, ?)')
}

export function removeReaction(visit: PersonVisit): Promise<Response> {
  return react(visit, 'DELETE FROM reactions WHERE intention_id = ? AND person_id = ? AND kind = ?')
}

async function react({ env, params, person, now }: PersonVisit, sql: string): Promise<Response> {
  const { id } = await findIntention(env.DB, params.id, person, now)
  await env.DB.prepare(sql).bind(id, person.id, params.kind).run()
  const { coracoes, oracoes, minhas } = await findIntention(env.DB, id, person, now)
  const count: ReactionCount = { coracoes, oracoes, minhas }
  return ok(count)
}
