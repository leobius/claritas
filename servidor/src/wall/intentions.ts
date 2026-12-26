import { type Intention, type IntentionPage, LIMITS, PAGE_SIZE, type ReactionKind } from '../../../src/cloud/contract'
import { readJson } from '../http/body'
import { ApiError } from '../http/errors'
import { created, done, ok, type PersonVisit } from '../http/visit'
import { spendDaily } from '../people/dailyLimit'
import type { Person } from '../people/person'
import { publicText } from '../text/clean'
import { requireOwn } from './target'
import { endOf, INTENTION_IS_VISIBLE, lifeStart } from './visibility'

interface IntentionRow {
  readonly id: string
  readonly text: string
  readonly is_anonymous: number
  readonly created_at: number
  readonly hearts: number
  readonly prayers: number
  readonly comments: number
  readonly person_id: string
  readonly name: string
  readonly mine: string | null
}

interface Cursor {
  readonly createdAt: number
  readonly id: string
}

const START: Cursor = { createdAt: Number.MAX_SAFE_INTEGER, id: '' }
const CURSOR = /^(\d{1,15})_([\da-f-]{36})$/

const SELECT = `
  SELECT i.id, i.text, i.is_anonymous, i.created_at, i.hearts, i.prayers, i.comments, i.person_id, p.name,
    (SELECT group_concat(kind) FROM reactions r WHERE r.intention_id = i.id AND r.person_id = ?1) AS mine
  FROM intentions i CROSS JOIN people p ON p.id = i.person_id
  WHERE ${INTENTION_IS_VISIBLE}`
const PAGE = 'AND (i.created_at, i.id) < (?3, ?4) ORDER BY i.created_at DESC, i.id DESC LIMIT ?5'

export const PAGE_SQL = {
  todas: `${SELECT} ${PAGE}`,
  minhas: `${SELECT} AND i.person_id = ?1 ${PAGE}`,
} as const

export async function listIntentions({ env, url, person, now }: PersonVisit): Promise<Response> {
  const from = url.searchParams.get('de') ?? 'todas'
  if (from !== 'todas' && from !== 'minhas') throw new ApiError('texto-invalido')
  const cursor = parseCursor(url.searchParams.get('antes'))
  const { results } = await env.DB.prepare(PAGE_SQL[from])
    .bind(person.id, lifeStart(now), cursor.createdAt, cursor.id, PAGE_SIZE + 1)
    .all<IntentionRow>()
  const rows = results.slice(0, PAGE_SIZE)
  const last = results.length > PAGE_SIZE ? rows.at(-1) : undefined
  const page: IntentionPage = { itens: rows.map((row) => toIntention(row, person.id)), proximo: last ? `${last.created_at}_${last.id}` : null }
  return ok(page)
}

export async function readIntention({ env, params, person, now }: PersonVisit): Promise<Response> {
  return ok(await findIntention(env.DB, params.id, person, now))
}

export async function findIntention(db: D1Database, id: string | undefined, viewer: Person, now: Date): Promise<Intention> {
  const row = await db.prepare(`${SELECT} AND i.id = ?3`).bind(viewer.id, lifeStart(now), id).first<IntentionRow>()
  if (row === null) throw new ApiError('nao-encontrado')
  return toIntention(row, viewer.id)
}

export async function publishIntention({ env, request, person, now }: PersonVisit): Promise<Response> {
  const input = await readJson(request)
  const text = publicText(input.texto, LIMITS.intencao)
  if (typeof input.semNome !== 'boolean') throw new ApiError('texto-invalido')
  await spendDaily(env.DB, person, 'intentions_today', now)
  const id = crypto.randomUUID()
  await env.DB.prepare('INSERT INTO intentions (id, person_id, text, is_anonymous, created_at) VALUES (?, ?, ?, ?, ?)')
    .bind(id, person.id, text, Number(input.semNome), now.getTime())
    .run()
  return created(await findIntention(env.DB, id, person, now))
}

export async function removeIntention({ env, params, person }: PersonVisit): Promise<Response> {
  const { id } = await requireOwn(env.DB, person, 'intencao', params.id)
  await env.DB.prepare('DELETE FROM intentions WHERE id = ?').bind(id).run()
  return done()
}

function parseCursor(value: string | null): Cursor {
  if (value === null) return START
  const [, createdAt, id] = CURSOR.exec(value) ?? []
  if (!createdAt || !id) throw new ApiError('texto-invalido')
  return { createdAt: Number(createdAt), id }
}

function toIntention(row: IntentionRow, viewerId: string): Intention {
  return {
    id: row.id,
    texto: row.text,
    autor: row.is_anonymous ? null : { id: row.person_id, nome: row.name },
    criadaEm: new Date(row.created_at).toISOString(),
    acabaEm: endOf(row.created_at),
    minha: row.person_id === viewerId,
    coracoes: row.hearts,
    oracoes: row.prayers,
    comentarios: row.comments,
    minhas: (row.mine?.split(',') ?? []) as ReactionKind[],
  }
}
