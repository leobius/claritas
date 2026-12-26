import { type Env, listFrom } from '../env'

const APP_ORIGINS = ['https://localhost', 'capacitor://localhost']
const PREFLIGHT_SECONDS = '86400'

export function originOf(request: Request, env: Env): string | null | 'recusada' {
  const origin = request.headers.get('Origin')
  if (origin === null) return null
  const isKnown = origin === new URL(request.url).origin || APP_ORIGINS.includes(origin) || listFrom(env.DEV_ORIGINS).includes(origin)
  return isKnown ? origin : 'recusada'
}

export function preflightReply(): Response {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Max-Age': PREFLIGHT_SECONDS,
    },
  })
}

export function withHeaders(reply: Response, origin: string | null): Response {
  const headers = new Headers(reply.headers)
  headers.set('Cache-Control', 'no-store')
  headers.set('X-Content-Type-Options', 'nosniff')
  headers.append('Vary', 'Origin')
  if (origin !== null) headers.set('Access-Control-Allow-Origin', origin)
  return new Response(reply.body, { status: reply.status, headers })
}
