import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ApiErrorCode } from './contract'
import { httpAsk, tokenOf } from './httpBackend'

const API = 'https://api.exemplo.com'

function answers(...replies: readonly (Response | Error)[]) {
  const queue = [...replies]
  const fetcher = vi.fn<typeof fetch>(async () => {
    const next = queue.shift()
    if (!next || next instanceof Error) throw next ?? new Error('sem resposta marcada')
    return next
  })
  vi.stubGlobal('fetch', fetcher)
  return fetcher
}

const reply = (status: number, body?: unknown) => new Response(body === undefined ? null : JSON.stringify(body), { status })

function open() {
  const refused: ApiErrorCode[] = []
  const token = vi.fn<(isFresh?: boolean) => Promise<string | null>>(async (isFresh) => (isFresh ? 'novo' : 'velho'))
  return { ask: httpAsk({ apiUrl: API, tokenForRequest: () => token, onRefused: (code) => void refused.push(code) }), refused, token }
}

describe('pedidos ao servidor', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('manda o token e o corpo, e lê a resposta', async () => {
    const fetcher = answers(reply(200, { versao: 3 }))
    await expect(open().ask('PUT', '/copia', { base: 2 })).resolves.toEqual({ versao: 3 })
    const [url, init] = fetcher.mock.calls[0]
    expect(url).toBe(`${API}/copia`)
    expect(init).toMatchObject({ method: 'PUT', body: '{"base":2}', headers: { Authorization: 'Bearer velho', 'Content-Type': 'application/json' } })
  })

  it('aceita resposta sem corpo', async () => {
    answers(reply(204))
    await expect(open().ask('DELETE', '/eu')).resolves.toBeUndefined()
  })

  it('renova o token uma vez quando o servidor o recusa', async () => {
    const fetcher = answers(reply(401, { erro: 'sem-conta' }), reply(200, { ok: true }))
    const { ask, refused } = open()
    await expect(ask('GET', '/copia')).resolves.toEqual({ ok: true })
    expect(fetcher.mock.calls[1][1]).toMatchObject({ headers: { Authorization: 'Bearer novo' } })
    expect(refused).toEqual([])
  })

  it('avisa a sessão quando a conta ou o perfil não valem mais', async () => {
    answers(reply(401), reply(401), reply(404, { erro: 'sem-perfil' }))
    const { ask, refused } = open()
    await expect(ask('GET', '/copia')).rejects.toMatchObject({ code: 'sem-conta' })
    await expect(ask('GET', '/copia')).rejects.toMatchObject({ code: 'sem-perfil' })
    expect(refused).toEqual(['sem-conta', 'sem-perfil'])
  })

  it('traduz os erros: o do servidor, o desconhecido e a falta de rede', async () => {
    answers(reply(409, { erro: 'conflito' }), reply(500, { erro: 'coisa nova' }), new Response('<html>', { status: 502 }), new TypeError('Failed to fetch'), new Response('{', { status: 200 }))
    const { ask, refused } = open()
    for (const code of ['conflito', 'falha', 'falha', 'sem-rede', 'falha']) await expect(ask('GET', '/x'), code).rejects.toMatchObject({ code })
    expect(refused).toEqual([])
  })

  it('um pedido que começou com uma pessoa não termina com o login de outra', async () => {
    let person = 'primeira'
    const auth = { current: async () => ({ id: person, email: null, isEmailConfirmed: true }), token: async () => 'token' }
    const token = tokenOf(auth, () => person)()
    await expect(token()).resolves.toBe('token')
    person = 'segunda'
    await expect(token(true)).rejects.toMatchObject({ code: 'sem-rede' })
  })

  it('não usa o login de uma pessoa para mandar o que é de outra', async () => {
    const auth = { current: async () => ({ id: 'segunda', email: null, isEmailConfirmed: true }), token: async () => 'token' }
    await expect(tokenOf(auth, () => 'primeira')()()).rejects.toMatchObject({ code: 'sem-rede' })
    await expect(tokenOf(auth, () => 'segunda')()()).resolves.toBe('token')
    await expect(tokenOf({ ...auth, current: async () => null }, () => 'primeira')()()).resolves.toBeNull()
  })
})
