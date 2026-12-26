import { describe, expect, it, vi } from 'vitest'
import { createKeyFinder } from '../src/auth/keys'
import { join, refused, send } from './apoio/app'
import { googleKeysReply, type TokenChange, tokenFor } from './apoio/tokens'

const enter = async (change?: TokenChange) => send('/eu', { headers: { Authorization: `Bearer ${await tokenFor('uid-1', change)}` } })
const seconds = () => Math.floor(Date.now() / 1000)

describe('token do Firebase', () => {
  it.each(['google.com', 'password'])('aceita o verdadeiro, de %s, e diz que ainda falta o perfil', async (sign_in_provider) => {
    const { status, body } = await enter({ claims: { firebase: { sign_in_provider } } })
    expect([status, body]).toEqual([404, refused('sem-perfil')])
  })

  it.each<[string, () => TokenChange]>([
    ['assinado por outra chave', () => ({ isForged: true })],
    ['sem assinatura (alg none)', () => ({ header: { alg: 'none' } })],
    ['com o algoritmo trocado', () => ({ header: { alg: 'HS256' } })],
    ['de uma chave desconhecida', () => ({ header: { kid: 'outra' } })],
    ['vencido', () => ({ claims: { exp: seconds() - 1 } })],
    ['sem prazo', () => ({ claims: { exp: undefined } })],
    ['emitido no futuro', () => ({ claims: { iat: seconds() + 600 } })],
    ['com entrada no futuro', () => ({ claims: { auth_time: seconds() + 600 } })],
    ['de outro projeto', () => ({ claims: { aud: 'outro', iss: 'https://securetoken.google.com/outro' } })],
    ['com o emissor de outro projeto', () => ({ claims: { iss: 'https://securetoken.google.com/outro' } })],
    ['com o público de outro projeto', () => ({ claims: { aud: 'outro' } })],
    ['sem uid', () => ({ claims: { sub: '' } })],
    ['com uid que não é texto', () => ({ claims: { sub: 7 } })],
    ['de entrada anônima', () => ({ claims: { firebase: { sign_in_provider: 'anonymous' } } })],
    ['de entrada por telefone', () => ({ claims: { firebase: { sign_in_provider: 'phone' } } })],
    ['sem dizer como entrou', () => ({ claims: { firebase: undefined } })],
  ])('recusa o token %s', async (_name, change) => {
    const { status, body } = await enter(change())
    expect([status, body]).toEqual([401, refused('sem-conta')])
  })

  it('recusa quando alguém troca o uid de um token assinado', async () => {
    const [header, , signature] = (await tokenFor('uid-1')).split('.')
    const [, otherClaims] = (await tokenFor('uid-2')).split('.')
    const { status } = await send('/eu', { headers: { Authorization: `Bearer ${header}.${otherClaims}.${signature}` } })
    expect(status).toBe(401)
  })

  it.each([undefined, '', 'Bearer', 'Bearer a.b', 'Bearer a.b.c', 'Bearer bnVsbA.bnVsbA.bnVsbA', 'Basic YTpi'])('recusa o cabeçalho %j', async (value) => {
    const { status, body } = await send('/eu', value === undefined ? {} : { headers: { Authorization: value } })
    expect([status, body]).toEqual([401, refused('sem-conta')])
  })

  it('não culpa a pessoa quando o Google está fora do ar', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 503 })))
    await expect(createKeyFinder()('chave-de-teste', new Date())).rejects.toThrow('503')
  })
})

describe('chaves do Google', () => {
  it('guarda pelo tempo do Cache-Control, descontado o Age, e só então busca de novo', async () => {
    const fetchKeys = vi.fn(async () => googleKeysReply())
    vi.stubGlobal('fetch', fetchKeys)
    const findKey = createKeyFinder()
    const start = Date.now()
    await findKey('chave-de-teste', new Date(start))
    await findKey('desconhecida', new Date(start + 2_999_000))
    expect(fetchKeys).toHaveBeenCalledTimes(1)
    await findKey('chave-de-teste', new Date(start + 3_000_000))
    expect(fetchKeys).toHaveBeenCalledTimes(2)
  })
})

describe('freio por minuto', () => {
  it('segura quem pede demais, sem atrapalhar os outros nem impedir de apagar a conta', async () => {
    const hurried = await join('Apressado')
    const answers = await Promise.all(Array.from({ length: 60 }, () => hurried.call('GET', '/eu')))
    expect(answers.filter(({ status }) => status === 429)).toHaveLength(1)
    expect((await join('Ana')).id).toBeTruthy()
    expect((await hurried.call('DELETE', '/eu')).status).toBe(204)
  })

  it('segura antes quem só grava', async () => {
    const ana = await join('Ana')
    const answers = await Promise.all(Array.from({ length: 30 }, () => ana.call('PUT', '/copia', {})))
    expect(answers.filter(({ status }) => status === 429)).toHaveLength(1)
    expect((await ana.call('GET', '/eu')).status).toBe(200)
  })
})
