import type { CopyApi, WallApi } from './client'
import type { AuthPort, Backend, ProfileApi } from './backend'
import type { CloudConfig } from './config'
import type { ApiErrorCode, Block, CloudCopy, Comment, Intention, IntentionPage, Profile, ReactionCount, Reported } from './contract'
import { apiErrorCode, CloudError, cloudErrorCode } from './errors'
import { firebaseAuth } from './firebaseAuth'

const TIMEOUT_MS = 20_000
const UNAUTHORIZED = 401

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'
type Ask = <T>(method: Method, path: string, body?: unknown) => Promise<T>

export interface HttpOptions {
  readonly person: () => string | null
  readonly onRefused: (code: ApiErrorCode) => void
}

interface AskOptions extends Pick<HttpOptions, 'onRefused'> {
  readonly apiUrl: string
  readonly tokenForRequest: () => AuthPort['token']
}

async function send(url: string, method: Method, token: string, body: unknown): Promise<Response> {
  const headers = { Authorization: `Bearer ${token}`, ...(body !== undefined && { 'Content-Type': 'application/json' }) }
  try {
    return await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(TIMEOUT_MS), cache: 'no-store' })
  } catch (error) {
    throw new CloudError('sem-rede', { cause: error })
  }
}

async function bodyOf(response: Response): Promise<unknown> {
  const text = await response.text().catch((error: unknown) => {
    throw new CloudError('sem-rede', { cause: error })
  })
  if (!text) return undefined
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new CloudError('falha', { cause: error })
  }
}

async function errorOf(response: Response): Promise<CloudError> {
  const body = await bodyOf(response).catch(() => undefined)
  const raw = typeof body === 'object' && body !== null && 'erro' in body ? body.erro : undefined
  return new CloudError(raw === undefined && response.status === UNAUTHORIZED ? 'sem-conta' : apiErrorCode(raw))
}

export function httpAsk({ apiUrl, tokenForRequest, onRefused }: AskOptions): Ask {
  const attempt = async (token: AuthPort['token'], method: Method, path: string, body: unknown, isFresh: boolean): Promise<Response> => {
    const key = await token(isFresh)
    if (!key) throw new CloudError('sem-conta')
    return send(apiUrl + path, method, key, body)
  }
  const answer = async <T>(method: Method, path: string, body: unknown): Promise<T> => {
    const token = tokenForRequest()
    const first = await attempt(token, method, path, body, false)
    const response = first.status === UNAUTHORIZED ? await attempt(token, method, path, body, true) : first
    if (response.ok) return (await bodyOf(response)) as T
    throw await errorOf(response)
  }
  return async <T>(method: Method, path: string, body?: unknown): Promise<T> => {
    try {
      return await answer<T>(method, path, body)
    } catch (error) {
      const code = cloudErrorCode(error)
      if (code === 'sem-conta' || code === 'sem-perfil' || code === 'email-nao-confirmado') onRefused(code)
      throw error
    }
  }
}

export function tokenOf(auth: Pick<AuthPort, 'current' | 'token'>, person: HttpOptions['person']): AskOptions['tokenForRequest'] {
  return () => {
    const starter = person()
    return async (isFresh) => {
      const user = await auth.current()
      if (user && user.id !== starter) throw new CloudError('sem-rede')
      return user && auth.token(isFresh)
    }
  }
}

async function orNull<T>(asking: Promise<T>, missing: ApiErrorCode): Promise<T | null> {
  try {
    return await asking
  } catch (error) {
    if (cloudErrorCode(error) === missing) return null
    throw error
  }
}

const part = encodeURIComponent

function profileApi(ask: Ask, askAsEntering: Ask): ProfileApi {
  return {
    readProfile: () => orNull(askAsEntering<Profile>('GET', '/eu'), 'sem-perfil'),
    saveProfile: (input) => ask<Profile>('PUT', '/eu', input),
    deleteProfile: async () => void (await orNull(ask('DELETE', '/eu'), 'sem-perfil')),
  }
}

function copyApi(ask: Ask): CopyApi {
  return {
    readCopy: () => orNull(ask<CloudCopy>('GET', '/copia'), 'nao-encontrado'),
    saveCopy: (input) => ask('PUT', '/copia', input),
  }
}

function wallApi(ask: Ask): WallApi {
  return {
    intentions: ({ before, mine = false }) => ask<IntentionPage>('GET', `/intencoes?de=${mine ? 'minhas' : 'todas'}${before ? `&antes=${part(before)}` : ''}`),
    intention: (id) => ask<Intention>('GET', `/intencoes/${part(id)}`),
    publish: (input) => ask<Intention>('POST', '/intencoes', input),
    removeIntention: (id) => ask('DELETE', `/intencoes/${part(id)}`),
    react: (id, kind, isOn) => ask<ReactionCount>(isOn ? 'PUT' : 'DELETE', `/intencoes/${part(id)}/reacoes/${kind}`),
    comments: (id) => ask<readonly Comment[]>('GET', `/intencoes/${part(id)}/comentarios`),
    comment: (id, texto) => ask<Comment>('POST', `/intencoes/${part(id)}/comentarios`, { texto }),
    removeComment: (id) => ask('DELETE', `/comentarios/${part(id)}`),
    report: (input) => ask('POST', '/denuncias', input),
    block: (input) => ask('PUT', '/bloqueios', input),
    blocks: () => ask<readonly Block[]>('GET', '/bloqueios'),
    unblock: (id) => ask('DELETE', `/bloqueios/${part(id)}`),
    reported: () => ask<readonly Reported[]>('GET', '/moderacao'),
    moderate: (input) => ask('POST', '/moderacao', input),
  }
}

export function httpBackend({ apiUrl, firebase }: CloudConfig, { person, onRefused }: HttpOptions): Backend {
  const auth = firebaseAuth(firebase)
  const askProfile = httpAsk({ apiUrl, tokenForRequest: tokenOf(auth, person), onRefused: () => undefined })
  const askAsEntering = httpAsk({ apiUrl, tokenForRequest: () => auth.token, onRefused: () => undefined })
  const ask: Ask = (method, path, body) => {
    const starter = person()
    const refuse: HttpOptions['onRefused'] = (code) => {
      if (person() === starter) onRefused(code)
    }
    return httpAsk({ apiUrl, tokenForRequest: tokenOf(auth, person), onRefused: refuse })(method, path, body)
  }
  return { auth, profile: profileApi(askProfile, askAsEntering), copy: copyApi(ask), wall: wallApi(ask) }
}
