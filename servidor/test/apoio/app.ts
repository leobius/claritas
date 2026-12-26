import { env } from 'cloudflare:workers'
import { vi } from 'vitest'
import type { Comment, Intention, IntentionPage, Profile } from '../../../src/cloud/contract'
import worker from '../../src/index'
import { type TokenChange, tokenFor } from './tokens'

export interface Answer<T = unknown> {
  readonly status: number
  readonly body: T
  readonly headers: Headers
}

const SITE = 'https://servidor.teste'

export async function send<T = unknown>(path: string, init: RequestInit = {}): Promise<Answer<T>> {
  const reply = await worker.fetch(new Request(`${SITE}${path}`, init) as Request<unknown, IncomingRequestCfProperties>, env)
  const text = await reply.text()
  return { status: reply.status, body: (text === '' ? null : JSON.parse(text)) as T, headers: reply.headers }
}

export interface Phone {
  readonly uid: string
  readonly call: <T = unknown>(method: string, path: string, body?: unknown) => Promise<Answer<T>>
}

export function phoneOf(uid: string, change?: TokenChange): Phone {
  return {
    uid,
    call: async (method, path, body) =>
      send(path, {
        method,
        headers: { Authorization: `Bearer ${await tokenFor(uid, change)}`, Origin: 'https://localhost' },
        ...(body !== undefined && { body: JSON.stringify(body) }),
      }),
  }
}

export interface Member extends Phone {
  readonly id: string
}

export const VALID_PROFILE = { nome: 'Ana', nascimento: '1990-05-10', termos: 1, autorizaFe: true }

export async function join(nome: string, uid = `uid-${crypto.randomUUID()}`, change?: TokenChange): Promise<Member> {
  const phone = phoneOf(uid, change)
  const { status, body } = await phone.call<Profile>('PUT', '/eu', { ...VALID_PROFILE, nome })
  if (status !== 200) throw new Error(`Perfil não criado: ${status}`)
  return { ...phone, id: body.id }
}

export const joinModerator = () => join('Irmã Clara', 'uid-de-quem-modera')

export async function publish(member: Member, texto = 'Rezem pela minha avó', semNome = false): Promise<Intention> {
  const { status, body } = await member.call<Intention>('POST', '/intencoes', { texto, semNome })
  if (status !== 201) throw new Error(`Intenção não publicada: ${status} ${JSON.stringify(body)}`)
  return body
}

export async function comment(member: Member, intentionId: string, texto = 'Estou rezando com você'): Promise<Comment> {
  const { status, body } = await member.call<Comment>('POST', `/intencoes/${intentionId}/comentarios`, { texto })
  if (status !== 201) throw new Error(`Comentário não publicado: ${status}`)
  return body
}

export async function wallOf(member: Member, query = ''): Promise<readonly string[]> {
  const { body } = await member.call<IntentionPage>('GET', `/intencoes${query}`)
  return body.itens.map(({ id }) => id)
}

export function travelTo(moment: string | number): void {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(moment) })
}

export async function countRows(table: string): Promise<number> {
  const row = await env.DB.prepare(`SELECT COUNT(*) AS total FROM ${table}`).first<{ total: number }>()
  return row?.total ?? -1
}

export async function setSpent(counter: 'comments_today' | 'writes_today', value: number): Promise<void> {
  await env.DB.prepare(`UPDATE marks SET ${counter} = ?`).bind(value).run()
}

export const refused = (erro: string) => ({ erro })
