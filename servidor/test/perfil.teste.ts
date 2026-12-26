import { env } from 'cloudflare:workers'
import { describe, expect, it } from 'vitest'
import { LIMITS, type Profile } from '../../src/cloud/contract'
import { isOldEnough } from '../src/people/calendar'
import { comment, countRows, join, joinModerator, phoneOf, publish, refused, travelTo, VALID_PROFILE as VALID } from './apoio/app'

describe('criar o perfil', () => {
  it('devolve o perfil com um id que não é o uid', async () => {
    const phone = phoneOf('uid-secreto')
    expect((await phone.call('GET', '/eu')).body).toEqual(refused('sem-perfil'))
    const { status, body } = await phone.call<Profile>('PUT', '/eu', { ...VALID, nome: '  Ana   Maria ' })
    expect(status).toBe(200)
    expect(body).toEqual({ id: expect.stringMatching(/^[\da-f-]{36}$/), nome: 'Ana Maria', criadoEm: expect.any(String), modera: false, suspenso: false })
    expect((await phone.call('GET', '/eu')).body).toEqual(body)
  })

  it('não guarda a data de nascimento, só que a idade foi conferida', async () => {
    await phoneOf('uid-1').call('PUT', '/eu', VALID)
    const row = await env.DB.prepare('SELECT * FROM people').first<Record<string, unknown>>()
    expect(row).toMatchObject({ age_checked_at: expect.any(Number), terms_version: 1, terms_accepted_at: expect.any(Number), faith_consent_at: expect.any(Number) })
    expect(JSON.stringify(row)).not.toContain('1990')
  })

  it.each([
    ['sem nascimento', { nascimento: undefined }, 403, 'idade'],
    ['menor de 16', { nascimento: '2015-01-01' }, 403, 'idade'],
    ['data que não existe', { nascimento: '1990-02-31' }, 403, 'idade'],
    ['data em outro formato', { nascimento: '10/05/1990' }, 403, 'idade'],
    ['sem aceitar os termos', { termos: undefined }, 400, 'termos'],
    ['com termos de outra versão', { termos: 99 }, 400, 'termos'],
    ['sem autorizar os dados de fé', { autorizaFe: undefined }, 400, 'termos'],
    ['com autorização que não é um sim', { autorizaFe: 'true' }, 400, 'termos'],
    ['sem nome', { nome: ' ' }, 400, 'texto-invalido'],
    ['com nome comprido', { nome: 'a'.repeat(41) }, 400, 'texto-invalido'],
    ['com telefone no nome', { nome: 'Ana 11 98888-7777' }, 400, 'texto-invalido'],
    ['com nome que não é texto', { nome: 12 }, 400, 'texto-invalido'],
  ])('recusa %s', async (_name, change, status, erro) => {
    const answer = await phoneOf('uid-1').call('PUT', '/eu', { ...VALID, ...change })
    expect([answer.status, answer.body]).toEqual([status, refused(erro)])
    expect(await countRows('people')).toBe(0)
  })

  it('conta a idade pelo dia de São Paulo: a conta abre no aniversário de 16', () => {
    expect(isOldEnough('2010-12-26', new Date('2026-12-26T02:59:00Z'))).toBe(false)
    expect(isOldEnough('2010-12-26', new Date('2026-12-26T03:00:00Z'))).toBe(true)
    expect(isOldEnough('2008-02-29', new Date('2024-02-29T12:00:00Z'))).toBe(true)
  })
})

describe('mudar o perfil', () => {
  it('troca o nome sem pedir de novo a data nem os termos, e mantém o id', async () => {
    const ana = await join('Ana')
    const { body } = await ana.call<Profile>('PUT', '/eu', { nome: 'Ana Clara' })
    expect(body).toMatchObject({ id: ana.id, nome: 'Ana Clara' })
  })

  it('anota quando a pessoa aceita termos novos', async () => {
    const ana = await join('Ana')
    await env.DB.prepare('UPDATE people SET terms_version = 0, terms_accepted_at = 0').run()
    await ana.call('PUT', '/eu', { nome: 'Ana', termos: 1 })
    expect(await env.DB.prepare('SELECT terms_version, terms_accepted_at > 0 AS is_dated FROM people').first()).toEqual({ terms_version: 1, is_dated: 1 })
  })

  it('diz quem modera', async () => {
    const { call } = await joinModerator()
    expect((await call<Profile>('GET', '/eu')).body.modera).toBe(true)
  })
})

describe('apagar a conta', () => {
  it('leva tudo o que é da pessoa e deixa o resto com as contagens certas', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [fromAna, fromBia] = [await publish(ana), await publish(bia)]
    await ana.call('PUT', '/copia', { base: 0, dados: '{}' })
    await comment(bia, fromAna.id)
    const spoken = await comment(ana, fromBia.id)
    await ana.call('PUT', `/intencoes/${fromBia.id}/reacoes/coracao`)
    await ana.call('PUT', `/intencoes/${fromBia.id}/reacoes/rezei`)
    await bia.call('PUT', `/intencoes/${fromAna.id}/reacoes/rezei`)
    await bia.call('POST', '/denuncias', { alvo: 'comentario', id: spoken.id, razao: 'outro' })
    await ana.call('POST', '/denuncias', { alvo: 'intencao', id: fromBia.id, razao: 'outro' })
    await ana.call('PUT', '/bloqueios', { alvo: 'intencao', id: fromBia.id })
    await bia.call('PUT', '/bloqueios', { alvo: 'intencao', id: fromAna.id })

    expect((await ana.call('DELETE', '/eu')).status).toBe(204)

    expect((await ana.call('GET', '/eu')).body).toEqual(refused('sem-perfil'))
    const left = await Promise.all(['people', 'copies', 'intentions', 'comments', 'reactions', 'reports', 'blocks'].map(countRows))
    expect(left).toEqual([1, 0, 1, 0, 0, 0, 0])
    expect((await bia.call('GET', `/intencoes/${fromBia.id}`)).body).toMatchObject({ coracoes: 0, oracoes: 0, comentarios: 0 })
  })

  it('pode ser repetido sem erro', async () => {
    const ana = await join('Ana')
    await ana.call('DELETE', '/eu')
    expect((await ana.call('DELETE', '/eu')).status).toBe(204)
  })
})

describe('cópia na nuvem', () => {
  it('guarda, devolve igual e conta as versões', async () => {
    const ana = await join('Ana')
    expect((await ana.call('GET', '/copia')).body).toEqual(refused('nao-encontrado'))
    const dados = '{\n  "app": "claritas",\n  "caderno": "É \\"Páscoa\\" ✝"\n}'
    travelTo('2027-01-10T12:00:00Z')
    expect((await ana.call('PUT', '/copia', { base: 0, dados })).body).toEqual({ versao: 1, salvaEm: '2027-01-10T12:00:00.000Z' })
    expect((await ana.call('PUT', '/copia', { base: 1, dados })).body).toMatchObject({ versao: 2 })
    expect((await ana.call('GET', '/copia')).body).toEqual({ versao: 2, salvaEm: '2027-01-10T12:00:00.000Z', dados })
  })

  it('não deixa um aparelho atrasado passar por cima do outro', async () => {
    const ana = await join('Ana')
    await ana.call('PUT', '/copia', { base: 0, dados: 'do celular' })
    for (const base of [0, 2]) {
      const answer = await ana.call('PUT', '/copia', { base, dados: 'do tablet' })
      expect([answer.status, answer.body], String(base)).toEqual([409, refused('conflito')])
    }
    expect((await ana.call('GET', '/copia')).body).toMatchObject({ versao: 1, dados: 'do celular' })
  })

  it('deixa passar só um de dois envios ao mesmo tempo', async () => {
    const ana = await join('Ana')
    const answers = await Promise.all(['a', 'b'].map((dados) => ana.call('PUT', '/copia', { base: 0, dados })))
    expect(answers.map(({ status }) => status).toSorted()).toEqual([200, 409])
  })

  it('aceita até o limite, contado em bytes, e recusa um a mais', async () => {
    const ana = await join('Ana')
    const full = 'é'.repeat(LIMITS.copiaBytes / 2)
    expect((await ana.call('PUT', '/copia', { base: 0, dados: full })).status).toBe(200)
    const answer = await ana.call('PUT', '/copia', { base: 1, dados: `${full}a` })
    expect([answer.status, answer.body]).toEqual([413, refused('grande-demais')])
    expect((await ana.call('PUT', '/copia', { base: 1, dados: 'a'.repeat(2_000_000) })).status).toBe(413)
  })

  it.each([{ base: -1, dados: 'a' }, { base: 1.5, dados: 'a' }, { base: '0', dados: 'a' }, { base: 0 }, { base: 0, dados: '' }])('recusa %j', async (input) => {
    const ana = await join('Ana')
    expect((await ana.call('PUT', '/copia', input)).body).toEqual(refused('texto-invalido'))
  })

  it('é de cada um: a de uma pessoa não aparece para outra', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    await ana.call('PUT', '/copia', { base: 0, dados: 'segredo' })
    expect((await bia.call('GET', '/copia')).status).toBe(404)
  })
})
