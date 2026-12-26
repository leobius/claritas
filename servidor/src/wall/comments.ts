import { type Comment, LIMITS } from '../../../src/cloud/contract'
import { readJson } from '../http/body'
import { created, done, ok, type PersonVisit } from '../http/visit'
import { spendDaily } from '../people/dailyLimit'
import { publicText } from '../text/clean'
import { findIntention } from './intentions'
import { requireOwn } from './target'
import { COMMENT_IS_NAMELESS, COMMENT_IS_VISIBLE } from './visibility'

const MAX_COMMENTS = 200

interface CommentRow {
  readonly id: string
  readonly text: string
  readonly created_at: number
  readonly person_id: string
  readonly name: string
  readonly is_anonymous: number
}

export const COMMENTS_SQL = `
  SELECT c.id, c.text, c.created_at, c.person_id, p.name, ${COMMENT_IS_NAMELESS} AS is_anonymous
  FROM intentions i CROSS JOIN comments c ON c.intention_id = i.id CROSS JOIN people p ON p.id = c.person_id
  WHERE i.id = ?2 AND ${COMMENT_IS_VISIBLE}
  ORDER BY c.created_at DESC, c.id DESC LIMIT ?3`

export async function listComments({ env, params, person, now }: PersonVisit): Promise<Response> {
  const { id } = await findIntention(env.DB, params.id, person, now)
  const { results } = await env.DB.prepare(COMMENTS_SQL).bind(person.id, id, MAX_COMMENTS).all<CommentRow>()
  return ok(results.toReversed().map((row) => toComment(row, person.id)))
}

export async function publishComment({ env, request, params, person, now }: PersonVisit): Promise<Response> {
  const text = publicText((await readJson(request)).texto, LIMITS.comentario)
  const intention = await findIntention(env.DB, params.id, person, now)
  await spendDaily(env.DB, person, 'comments_today', now)
  const isAnonymous = intention.minha && intention.autor === null
  const row: CommentRow = { id: crypto.randomUUID(), text, created_at: now.getTime(), person_id: person.id, name: person.name, is_anonymous: Number(isAnonymous) }
  await env.DB.prepare('INSERT INTO comments (id, intention_id, person_id, text, created_at) VALUES (?, ?, ?, ?, ?)')
    .bind(row.id, intention.id, person.id, text, row.created_at)
    .run()
  return created(toComment(row, person.id))
}

export async function removeComment({ env, params, person }: PersonVisit): Promise<Response> {
  const { id } = await requireOwn(env.DB, person, 'comentario', params.id)
  await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(id).run()
  return done()
}

function toComment(row: CommentRow, viewerId: string): Comment {
  return {
    id: row.id,
    texto: row.text,
    autor: row.is_anonymous ? null : { id: row.person_id, nome: row.name },
    criadoEm: new Date(row.created_at).toISOString(),
    meu: row.person_id === viewerId,
  }
}
