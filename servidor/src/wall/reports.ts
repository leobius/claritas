import { LIMITS, type ReportReason } from '../../../src/cloud/contract'
import { readJson } from '../http/body'
import { ApiError } from '../http/errors'
import { done, type PersonVisit } from '../http/visit'
import { optionalNote } from '../text/clean'
import { requireOthers } from './target'

const REASONS = { ofensa: true, golpe: true, 'expoe-alguem': true, perigo: true, outro: true } satisfies Record<ReportReason, true>

export async function report({ env, request, person, now }: PersonVisit): Promise<Response> {
  const input = await readJson(request)
  if (typeof input.razao !== 'string' || !Object.hasOwn(REASONS, input.razao)) throw new ApiError('texto-invalido')
  const note = optionalNote(input.motivo, LIMITS.motivo.max)
  const target = await requireOthers(env.DB, person, input)
  const column = target.kind === 'intencao' ? 'intention_id' : 'comment_id'
  await env.DB.prepare(`INSERT INTO reports (person_id, ${column}, reason, note, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`)
    .bind(person.id, target.id, input.razao, note, now.getTime())
    .run()
  return done()
}
