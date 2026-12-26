import type { Login } from '../auth/token'
import type { Env } from '../env'
import type { Person } from '../people/person'

export interface Visit extends Login {
  readonly env: Env
  readonly request: Request
  readonly url: URL
  readonly params: Readonly<Record<string, string | undefined>>
  readonly now: Date
}

export interface PersonVisit extends Visit {
  readonly person: Person
}

export function ok(body: unknown): Response {
  return Response.json(body)
}

export function created(body: unknown): Response {
  return Response.json(body, { status: 201 })
}

export function done(): Response {
  return new Response(null, { status: 204 })
}
