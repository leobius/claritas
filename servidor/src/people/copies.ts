import { type CloudCopy, LIMITS } from '../../../src/cloud/contract'
import { readJson } from '../http/body'
import { ApiError } from '../http/errors'
import { ok, type PersonVisit } from '../http/visit'

const BODY_BYTES = LIMITS.copiaBytes * 2 + 1_000

interface CopyRow {
  readonly version: number
  readonly saved_at: number
  readonly data: string
}

export async function readCopy({ env, person }: PersonVisit): Promise<Response> {
  const row = await env.DB.prepare('SELECT version, saved_at, data FROM copies WHERE person_id = ?').bind(person.id).first<CopyRow>()
  if (row === null) throw new ApiError('nao-encontrado')
  const copy: CloudCopy = { versao: row.version, salvaEm: new Date(row.saved_at).toISOString(), dados: row.data }
  return ok(copy)
}

export async function saveCopy({ env, request, person, now }: PersonVisit): Promise<Response> {
  const { base, dados } = await readJson(request, BODY_BYTES)
  if (typeof base !== 'number' || !Number.isSafeInteger(base) || base < 0) throw new ApiError('texto-invalido')
  if (typeof dados !== 'string' || dados === '') throw new ApiError('texto-invalido')
  if (new TextEncoder().encode(dados).byteLength > LIMITS.copiaBytes) throw new ApiError('grande-demais')
  const sql =
    base === 0
      ? 'INSERT INTO copies (person_id, version, saved_at, data) VALUES (?1, ?2 + 1, ?3, ?4) ON CONFLICT DO NOTHING'
      : 'UPDATE copies SET version = ?2 + 1, saved_at = ?3, data = ?4 WHERE person_id = ?1 AND version = ?2'
  const { meta } = await env.DB.prepare(sql).bind(person.id, base, now.getTime(), dados).run()
  if (meta.changes === 0) throw new ApiError('conflito')
  const saved: Pick<CloudCopy, 'versao' | 'salvaEm'> = { versao: base + 1, salvaEm: now.toISOString() }
  return ok(saved)
}
