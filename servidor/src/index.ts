import { createKeyFinder } from './auth/keys'
import { loginFrom } from './auth/token'
import { sweep } from './cleanup'
import type { Env } from './env'
import { originOf, preflightReply, withHeaders } from './http/cors'
import { ApiError, errorReply } from './http/errors'
import { ok, type Visit } from './http/visit'
import { spendDaily } from './people/dailyLimit'
import { findPerson, type Person } from './people/person'
import { type Match, matchRoute, type Route } from './routes'

const DELETE_PAGE_CONFIG = '/apagar-conta/config'

const findKey = createKeyFinder()

export default {
  async fetch(request, env) {
    const origin = originOf(request, env)
    if (origin === 'recusada') return withHeaders(errorReply('sem-permissao'), null)
    if (request.method === 'OPTIONS') return withHeaders(preflightReply(), origin)
    return withHeaders(await answer(request, env), origin)
  },

  async scheduled(controller, env) {
    await sweep(env.DB, new Date(controller.scheduledTime))
  },
} satisfies ExportedHandler<Env>

async function answer(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url)
  if (request.method === 'GET' && url.pathname === DELETE_PAGE_CONFIG) return ok(webConfig(env))
  const match = matchRoute(request.method, url.pathname)
  if (match === null) return errorReply('nao-encontrado')
  try {
    return await run(match, request, env, url)
  } catch (error) {
    if (error instanceof ApiError) return errorReply(error.code)
    logFailure(match, error)
    return errorReply('falha')
  }
}

async function run({ route, params }: Match, request: Request, env: Env, url: URL): Promise<Response> {
  const now = new Date()
  const login = await loginFrom(request.headers.get('Authorization'), env.FIREBASE_PROJECT_ID, now, findKey)
  if (!route.isUnlimited) await holdBack(env, route, login.uid)
  const visit: Visit = { env, request, url, params, now, ...login }
  if (route.needs === 'conta') return route.handle(visit)
  const person = requirePermission(await findPerson(env, login.uid), route.needs, login.isEmailVerified)
  if (route.isCounted) await spendDaily(env.DB, person, 'writes_today', now)
  return route.handle({ ...visit, person })
}

async function holdBack(env: Env, { method }: Route, uid: string): Promise<void> {
  const limiters = method === 'GET' ? [env.RATE_LIMITER] : [env.RATE_LIMITER, env.WRITE_LIMITER]
  const answers = await Promise.all(limiters.map((limiter) => limiter.limit({ key: uid })))
  if (answers.some(({ success }) => !success)) throw new ApiError('muitos-pedidos')
}

function requirePermission(person: Person | null, needs: Route['needs'], isEmailVerified: boolean): Person {
  if (person === null) throw new ApiError('sem-perfil')
  if (needs === 'moderar' && !person.isModerator) throw new ApiError('sem-permissao')
  if ((needs === 'escrever' || needs === 'publicar') && person.isSuspended) throw new ApiError('suspenso')
  if (needs === 'publicar' && !isEmailVerified) throw new ApiError('email-nao-confirmado')
  return person
}

function webConfig({ FIREBASE_PROJECT_ID, FIREBASE_WEB_API_KEY }: Env) {
  return { apiKey: FIREBASE_WEB_API_KEY, projectId: FIREBASE_PROJECT_ID, authDomain: `${FIREBASE_PROJECT_ID}.firebaseapp.com` }
}

function logFailure({ route }: Match, error: unknown): void {
  const isFromDatabase = error instanceof Error && error.message.startsWith('D1_ERROR')
  console.error({ rota: `${route.method} ${route.path}`, erro: isFromDatabase ? error.message : error instanceof Error ? error.name : 'desconhecido' })
}
