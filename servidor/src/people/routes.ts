import { LIMITS, TERMS_VERSION } from '../../../src/cloud/contract'
import { type JsonObject, readJson } from '../http/body'
import { ApiError } from '../http/errors'
import { done, ok, type Visit } from '../http/visit'
import { publicName } from '../text/clean'
import { dayIn, isOldEnough } from './calendar'
import { spendDaily } from './dailyLimit'
import { emailHmacOf, hasTombstone, hmacOf, rememberEmail, tombstoneStart } from './marks'
import { findPerson, type Person, toProfile } from './person'

export async function readProfile(visit: Visit): Promise<Response> {
  const person = await findVisitor(visit)
  if (person === null) throw new ApiError('sem-perfil')
  return ok(toProfile(person))
}

async function findVisitor({ env, uid, email, isEmailVerified }: Visit): Promise<Person | null> {
  const person = await findPerson(env, uid)
  if (person?.isSuspended && isEmailVerified) await rememberEmail(env, person, email)
  return person
}

export async function saveProfile(visit: Visit): Promise<Response> {
  const input = await readJson(visit.request)
  const person = await findPerson(visit.env, visit.uid)
  await (person === null ? createPerson(visit, input) : updatePerson(visit, person, input))
  return readProfile(visit)
}

export async function deletePerson(visit: Visit): Promise<Response> {
  const { env, uid, now } = visit
  await findVisitor(visit)
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO marks (uid_hmac, deleted_at) SELECT uid_hmac, ?2 FROM people WHERE firebase_uid = ?1
       ON CONFLICT (uid_hmac) DO UPDATE SET deleted_at = excluded.deleted_at`,
    ).bind(uid, now.getTime()),
    env.DB.prepare('DELETE FROM people WHERE firebase_uid = ?').bind(uid),
  ])
  return done()
}

async function createPerson({ env, uid, email, now }: Visit, input: JsonObject): Promise<void> {
  const name = publicName(input.nome, LIMITS.nome)
  if (!isOldEnough(input.nascimento, now)) throw new ApiError('idade')
  if (input.termos !== TERMS_VERSION || input.autorizaFe !== true) throw new ApiError('termos')
  const [id, uidHmac, today] = [crypto.randomUUID(), await hmacOf('uid', uid, env.UID_HMAC_KEY), dayIn(now)]
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO people (id, firebase_uid, uid_hmac, name, age_checked_at, terms_version, terms_accepted_at, faith_consent_at, created_at)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?5, ?5, ?5
       WHERE NOT EXISTS (SELECT 1 FROM marks WHERE uid_hmac = ?3 AND deleted_at > ?7)
         AND COALESCE((SELECT new_people FROM daily_totals WHERE day = ?8), 0) < ?9
       ON CONFLICT (firebase_uid) DO NOTHING`,
    ).bind(id, uid, uidHmac, name, now.getTime(), TERMS_VERSION, tombstoneStart(now), today, Number(env.MAX_NEW_PEOPLE_PER_DAY)),
    env.DB.prepare(
      `INSERT INTO daily_totals (day, new_people) SELECT ?1, 1 WHERE EXISTS (SELECT 1 FROM people WHERE id = ?2)
       ON CONFLICT (day) DO UPDATE SET new_people = new_people + 1`,
    ).bind(today, id),
    env.DB.prepare(
      `INSERT INTO marks (uid_hmac, email_hmac, suspended_at)
       SELECT ?1, email_hmac, suspended_at FROM marks WHERE email_hmac = ?2 AND EXISTS (SELECT 1 FROM people WHERE id = ?3) LIMIT 1
       ON CONFLICT (uid_hmac) DO UPDATE SET email_hmac = COALESCE(email_hmac, excluded.email_hmac), suspended_at = COALESCE(suspended_at, excluded.suspended_at)`,
    ).bind(uidHmac, await emailHmacOf(email, env.UID_HMAC_KEY), id),
  ])
  if ((await findPerson(env, uid)) !== null) return
  throw new ApiError((await hasTombstone(env.DB, uidHmac, now)) ? 'sem-conta' : 'lotado')
}

async function updatePerson({ env, now }: Visit, person: Person, input: JsonObject): Promise<void> {
  if (person.isSuspended) throw new ApiError('suspenso')
  const name = publicName(input.nome, LIMITS.nome)
  if (input.termos !== undefined && input.termos !== TERMS_VERSION) throw new ApiError('termos')
  await spendDaily(env.DB, person, 'writes_today', now)
  await env.DB.prepare(
    `UPDATE people SET name = ?2,
       terms_accepted_at = CASE WHEN ?3 > terms_version THEN ?4 ELSE terms_accepted_at END,
       terms_version = MAX(terms_version, ?3)
     WHERE id = ?1`,
  ).bind(person.id, name, input.termos ?? 0, now.getTime()).run()
}
