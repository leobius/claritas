import { env } from 'cloudflare:workers'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { hasContact } from '../src/text/contacts'
import { tidy } from '../src/text/clean'
import { join, phoneOf, refused, send } from './apoio/app'
import { tokenFor } from './apoio/tokens'

afterEach(() => vi.restoreAllMocks())

describe('texto', () => {
  it.each([
    ['espaços', '  Rezem   por\u00A0mim\t ', 'Rezem por mim'],
    ['quebras de linha', 'Um\r\n\r\n \n\nDois', 'Um\nDois'],
    ['caracteres de controle', 'Re\u0000zem\u0007', 'Rezem'],
    ['invisíveis', 'Re\u200Bzem \u202Epor\u2066 mim\uFEFF\u00AD', 'Rezem por mim'],
    ['acentos separados', 'Orac\u0327a\u0303o', 'Oração'],
    ['acentos empilhados', `a${'\u0301'.repeat(30)}`, 'á\u0301\u0301'],
    ['emoji composto, que fica inteiro', '👨‍👩‍👧 e ❤️', '👨‍👩‍👧 e ❤️'],
    ['junção solta', 'a\u200Db', 'ab'],
  ])('arruma %s', (_name, raw, expected) => expect(tidy(raw)).toBe(expected))

  it.each([
    'https://golpe.com', 'HTTP://GOLPE.COM', 'www.golpe.tk', 'entre em golpe.com.br já', 'GOLPE.COM', 'bit.ly/abc', 'wa.me/5511', 'golpe．com', 'ana@exemplo.pt', 'me chama no insta @fulano_1', '@ana', 'pix ana@banco',
    '(11) 98888-7777', '11988887777', '+55 11 9 8888 7777', '1 1 9 8 8 8 8 7 7 7 7', '１１９８８８８７７７７', '123.456.789-00', 'nasci em 25/12/2026, 98888-7777',
    '11_98888_7777', '11/98888/7777', '11*98888*7777', '11|98888|7777', '1/1/9/8/8/8/8/7/7/7/7', '11.9.8888.7777', '11 | 9 8888 * 7777',
  ])('vê contato em %s', (text) => expect(hasContact(text)).toBe(true))

  it.each([
    'Rezem por mim, preciso de um emprego.', 'Ele está doente.Com fé vai sarar', 'Pelo vô João (1950-2026)', 'Missa em 25/12/2026 às 19h30', 'Cirurgia dia 26.12.26 19h', 'Exame em 03-01-2027 08:00',
    'Jo 3,16 e Sl 22(23), 1-4', 'Ligue 188', '1 Cor 13,4-7', 'Leiam Jo 3,16-17 e 1 Cor 13,4-7', 'Novena de 01/01 - 09/01', 'Ano letivo 2025/2026', 'De 24/12/2026 a 1/1/2027, 19h30', 'Obrigado, amig@s!', 'Encontro @ 19h',
    'Rezei 3 terços e 150 Ave-Marias', 'Faz 10 anos, desde 2016...', 'Amém!!! ✝',
  ])('deixa passar %s', (text) => expect(hasContact(text)).toBe(false))
})

describe('origens', () => {
  it.each(['https://localhost', 'capacitor://localhost', 'http://localhost:5173'])('libera %s', async (origin) => {
    const preflight = await send('/intencoes', { method: 'OPTIONS', headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' } })
    expect([preflight.status, preflight.headers.get('Access-Control-Allow-Origin')]).toEqual([204, origin])
    expect(preflight.headers.get('Access-Control-Allow-Headers')).toContain('Authorization')
    const answer = await send('/eu', { headers: { Origin: origin } })
    expect([answer.status, answer.headers.get('Access-Control-Allow-Origin')]).toEqual([401, origin])
  })

  it.each(['https://malicioso.com', 'http://localhost', 'https://localhost.malicioso.com', 'null'])('recusa %s', async (origin) => {
    for (const method of ['OPTIONS', 'GET']) {
      const answer = await send('/eu', { method, headers: { Origin: origin, Authorization: `Bearer ${await tokenFor('uid-1')}` } })
      expect([answer.status, answer.headers.get('Access-Control-Allow-Origin')], method).toEqual([403, null])
    }
  })

  it('aceita a página de apagar a conta, que é do próprio servidor', async () => {
    expect((await send('/eu', { method: 'DELETE', headers: { Origin: 'https://servidor.teste', Authorization: `Bearer ${await tokenFor('uid-1')}` } })).status).toBe(204)
    expect((await send('/apagar-conta/config')).body).toEqual({ apiKey: 'chave-de-teste', projectId: 'claritas-teste', authDomain: 'claritas-teste.firebaseapp.com' })
  })
})

describe('erros', () => {
  it.each([['GET', '/nada'], ['POST', '/eu'], ['GET', '/intencoes/1'], ['GET', '/intencoes/../../eu/x']])('%s %s não existe', async (method, path) => {
    const answer = await phoneOf('uid-1').call(method, path)
    expect([answer.status, answer.body]).toEqual([404, refused('nao-encontrado')])
  })

  it('recusa corpo que não é um objeto JSON, sem repetir o que veio', async () => {
    const ana = await join('Ana')
    const headers = { Authorization: `Bearer ${await tokenFor(ana.uid)}` }
    for (const body of ['Rezem por mim', '[]', 'null', '"texto"', '']) {
      const answer = await send('/intencoes', { method: 'POST', headers, body })
      expect([answer.status, answer.body], body).toEqual([400, refused('texto-invalido')])
    }
    expect((await ana.call('POST', '/intencoes', { texto: 'a'.repeat(9000), semNome: false })).status).toBe(413)
  })

  it('responde só "falha" e não registra texto, nome nem token', async () => {
    const ana = await join('Ana Segredo')
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    await env.DB.prepare('DROP TABLE intentions').run()
    const answer = await ana.call('POST', '/intencoes', { texto: 'Pedido secreto', semNome: false })
    expect([answer.status, answer.body]).toEqual([500, refused('falha')])
    expect(log).toHaveBeenCalledTimes(1)
    const logged = JSON.stringify(log.mock.calls)
    expect(logged).toContain('POST /intencoes')
    expect(logged).not.toMatch(/secreto|Segredo|Bearer|uid-/)
  })

  it('não deixa resposta nenhuma guardada no caminho', async () => {
    expect((await send('/eu')).headers.get('Cache-Control')).toBe('no-store')
  })
})
