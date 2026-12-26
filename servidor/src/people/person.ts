import type { Profile } from '../../../src/cloud/contract'
import { type Env, listFrom } from '../env'

export interface Person {
  readonly id: string
  readonly uidHmac: string
  readonly name: string
  readonly createdAt: number
  readonly isSuspended: boolean
  readonly isModerator: boolean
}

interface PersonRow {
  readonly id: string
  readonly uid_hmac: string
  readonly name: string
  readonly created_at: number
  readonly suspended_at: number | null
}

export async function findPerson(env: Env, uid: string): Promise<Person | null> {
  const row = await env.DB.prepare(
    `SELECT p.id, p.uid_hmac, p.name, p.created_at, m.suspended_at
     FROM people p LEFT JOIN marks m ON m.uid_hmac = p.uid_hmac WHERE p.firebase_uid = ?`,
  ).bind(uid).first<PersonRow>()
  if (row === null) return null
  return {
    id: row.id,
    uidHmac: row.uid_hmac,
    name: row.name,
    createdAt: row.created_at,
    isSuspended: row.suspended_at !== null,
    isModerator: row.suspended_at === null && listFrom(env.MODERATOR_UIDS).includes(uid),
  }
}

export function toProfile(person: Person): Profile {
  return {
    id: person.id,
    nome: person.name,
    criadoEm: new Date(person.createdAt).toISOString(),
    modera: person.isModerator,
    suspenso: person.isSuspended,
  }
}
