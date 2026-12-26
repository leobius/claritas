import { createScheduledController } from 'cloudflare:test'
import { env } from 'cloudflare:workers'
import { describe, expect, it } from 'vitest'
import type { Comment, Intention, IntentionPage, ReactionCount } from '../../src/cloud/contract'
import worker from '../src/index'
import { COMMENTS_SQL } from '../src/wall/comments'
import { PAGE_SQL } from '../src/wall/intentions'
import { comment, countRows, join, joinModerator, phoneOf, publish, refused, setSpent, travelTo, wallOf } from './apoio/app'

describe('publicar', () => {
  it('devolve a intenção pronta, com a data de acabar', async () => {
    const ana = await join('Ana')
    travelTo('2027-01-10T12:00:00Z')
    expect(await publish(ana, '  Rezem  por mim,\n\n\npreciso de um emprego ')).toEqual({
      id: expect.any(String),
      texto: 'Rezem por mim,\npreciso de um emprego',
      autor: { id: ana.id, nome: 'Ana' },
      criadaEm: '2027-01-10T12:00:00.000Z',
      acabaEm: '2027-02-09T12:00:00.000Z',
      minha: true,
      coracoes: 0,
      oracoes: 0,
      comentarios: 0,
      minhas: [],
    })
  })

  it.each([
    ['curto', 'oi'], ['comprido', 'a'.repeat(401)], ['sem letra', '........'], ['com link', 'Vejam https://golpe.com.br'], ['com telefone', 'Me liguem: (11) 98888-7777'],
  ])('recusa texto %s', async (_name, texto) => {
    const ana = await join('Ana')
    const answer = await ana.call('POST', '/intencoes', { texto, semNome: false })
    expect([answer.status, answer.body]).toEqual([400, refused('texto-invalido')])
  })

  it('conta o tamanho como o app conta, com emoji valendo um', async () => {
    const ana = await join('Ana')
    expect((await publish(ana, `Amém${'🙏'.repeat(396)}`)).texto).toHaveLength(796)
    expect((await ana.call('POST', '/intencoes', { texto: `Amém${'🙏'.repeat(397)}`, semNome: false })).status).toBe(400)
  })

  it('exige dizer se o nome aparece', async () => {
    const ana = await join('Ana')
    expect((await ana.call('POST', '/intencoes', { texto: 'Rezem por mim' })).status).toBe(400)
  })

  it('exige perfil', async () => {
    const answer = await phoneOf('uid-1').call('POST', '/intencoes', { texto: 'Rezem por mim', semNome: true })
    expect([answer.status, answer.body]).toEqual([404, refused('sem-perfil')])
  })
})

describe('limites por dia', () => {
  it('para na terceira intenção; apagar não devolve a vez, e à meia-noite de São Paulo recomeça', async () => {
    const ana = await join('Ana')
    travelTo('2027-01-10T15:00:00Z')
    const first = await publish(ana)
    await publish(ana)
    await publish(ana)
    await ana.call('DELETE', `/intencoes/${first.id}`)
    const answer = await ana.call('POST', '/intencoes', { texto: 'Mais uma', semNome: false })
    expect([answer.status, answer.body]).toEqual([429, refused('muitos-pedidos')])
    travelTo('2027-01-11T02:59:00Z')
    expect((await ana.call('POST', '/intencoes', { texto: 'Mais uma', semNome: false })).status).toBe(429)
    travelTo('2027-01-11T03:00:00Z')
    await publish(ana)
  })

  it('não deixa passar mais de três nem ao mesmo tempo', async () => {
    const ana = await join('Ana')
    const answers = await Promise.all(Array.from({ length: 6 }, () => ana.call('POST', '/intencoes', { texto: 'Rezem por mim', semNome: true })))
    expect(answers.filter(({ status }) => status === 201)).toHaveLength(3)
  })

  it('conta os comentários à parte', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana)
    await comment(bia, id)
    await setSpent('comments_today', 29)
    await comment(bia, id)
    expect((await bia.call('POST', `/intencoes/${id}/comentarios`, { texto: 'Mais um' })).body).toEqual(refused('muitos-pedidos'))
    await publish(bia)
  })
})

describe('ler o mural', () => {
  it('vem das mais novas para as mais antigas, em páginas que não pulam nem repetem', async () => {
    const ana = await join('Ana')
    const start = Date.parse('2027-01-10T12:00:00Z')
    travelTo(start)
    const ids = Array.from({ length: 45 }, () => crypto.randomUUID())
    await env.DB.batch(ids.map((id, index) => env.DB.prepare('INSERT INTO intentions VALUES (?, ?, ?, 0, ?, 0, 0, 0)').bind(id, ana.id, `Pedido ${index}`, start - Math.floor(index / 3))))
    const pages: IntentionPage[] = []
    for (let next: string | null = ''; next !== null; next = pages.at(-1)!.proximo) {
      pages.push((await ana.call<IntentionPage>('GET', `/intencoes${next && `?antes=${next}`}`)).body)
    }
    const seen = pages.flatMap(({ itens }) => itens)
    expect(pages.map(({ itens }) => itens.length)).toEqual([20, 20, 5])
    expect(new Set(seen.map(({ id }) => id))).toEqual(new Set(ids))
    expect(seen.map(({ criadaEm }) => criadaEm)).toEqual(seen.map(({ criadaEm }) => criadaEm).toSorted().toReversed())
  })

  it('mostra só as minhas quando peço', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const mine = await publish(ana, 'Rezem por mim', true)
    await publish(bia)
    expect(await wallOf(ana, '?de=minhas')).toEqual([mine.id])
    expect(await wallOf(ana, '?de=todas')).toHaveLength(2)
  })

  it.each(['?antes=ontem', "?antes=1_' OR 1=1", '?de=outras'])('recusa %s', async (query) => {
    const ana = await join('Ana')
    expect((await ana.call('GET', `/intencoes${query}`)).status).toBe(400)
  })

  it('lê pelo índice, porque o D1 cobra por linha lida', async () => {
    const plans = await Promise.all(
      [[PAGE_SQL.todas, 5], [PAGE_SQL.minhas, 5], [COMMENTS_SQL, 3]].map(([sql, count]) =>
        env.DB.prepare(`EXPLAIN QUERY PLAN ${sql}`).bind(...Array.from({ length: Number(count) }, () => 1)).all<{ detail: string }>(),
      ),
    )
    const steps = plans.flatMap(({ results }) => results.map(({ detail }) => detail))
    expect(steps.filter((step) => /SCAN|TEMP B-TREE/.test(step))).toEqual([])
    expect(steps).toContainEqual(expect.stringContaining('intentions_by_date (created_at>? AND (created_at,id)<(?,?))'))
  })
})

describe('trinta dias', () => {
  it('some do mural na hora certa e a faxina apaga com tudo o que veio junto', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    travelTo('2027-01-10T12:00:00Z')
    const old = await publish(ana)
    await comment(bia, old.id)
    await bia.call('PUT', `/intencoes/${old.id}/reacoes/rezei`)
    await ana.call('POST', '/denuncias', { alvo: 'comentario', id: (await ana.call<Comment[]>('GET', `/intencoes/${old.id}/comentarios`)).body[0]!.id, razao: 'outro' })
    travelTo('2027-02-09T11:59:59Z')
    expect(await wallOf(bia)).toEqual([old.id])
    const recent = await publish(ana)

    travelTo('2027-02-09T12:00:00Z')
    expect(await wallOf(bia)).toEqual([recent.id])
    expect((await bia.call('GET', `/intencoes/${old.id}`)).status).toBe(404)
    expect((await bia.call('POST', `/intencoes/${old.id}/comentarios`, { texto: 'Rezei' })).status).toBe(404)

    await sweep()
    expect(await Promise.all(['intentions', 'comments', 'reactions', 'reports'].map(countRows))).toEqual([1, 0, 0, 0])
  })
})

describe('apagar', () => {
  it('só quem publicou ou quem modera', async () => {
    const [ana, bia, clara] = [await join('Ana'), await join('Bia'), await joinModerator()]
    const [first, second] = [await publish(ana), await publish(ana)]
    const spoken = await comment(ana, second.id)
    for (const path of [`/intencoes/${first.id}`, `/comentarios/${spoken.id}`]) {
      const answer = await bia.call('DELETE', path)
      expect([answer.status, answer.body], path).toEqual([403, refused('sem-permissao')])
    }
    expect((await ana.call('DELETE', `/intencoes/${first.id}`)).status).toBe(204)
    expect((await clara.call('DELETE', `/comentarios/${spoken.id}`)).status).toBe(204)
    expect((await clara.call('DELETE', `/intencoes/${second.id}`)).status).toBe(204)
    expect((await ana.call('DELETE', `/intencoes/${second.id}`)).body).toEqual(refused('nao-encontrado'))
  })
})

describe('reações', () => {
  it('conta uma por pessoa e tipo, e desfaz', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana)
    const react = async (method: string, kind: string) => (await bia.call<ReactionCount>(method, `/intencoes/${id}/reacoes/${kind}`)).body
    await react('PUT', 'coracao')
    expect(await react('PUT', 'coracao')).toEqual({ coracoes: 1, oracoes: 0, minhas: ['coracao'] })
    expect(await react('PUT', 'rezei')).toEqual({ coracoes: 1, oracoes: 1, minhas: ['coracao', 'rezei'] })
    await react('DELETE', 'coracao')
    expect(await react('DELETE', 'coracao')).toEqual({ coracoes: 0, oracoes: 1, minhas: ['rezei'] })
    expect((await ana.call<Intention>('GET', `/intencoes/${id}`)).body).toMatchObject({ oracoes: 1, minhas: [] })
    expect(await react('PUT', 'joinha')).toEqual(refused('nao-encontrado'))
  })
})

describe('comentários', () => {
  it('vêm do mais antigo ao mais novo, com quem escreveu', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana)
    travelTo(Date.now() + 1000)
    await comment(bia, id, 'Primeiro')
    travelTo(Date.now() + 1000)
    await comment(ana, id, 'Segundo')
    const { body } = await bia.call<Comment[]>('GET', `/intencoes/${id}/comentarios`)
    expect(body.map(({ texto, autor, meu }) => [texto, autor?.nome, meu])).toEqual([['Primeiro', 'Bia', true], ['Segundo', 'Ana', false]])
    expect((await ana.call<Intention>('GET', `/intencoes/${id}`)).body.comentarios).toBe(2)
  })
})

async function sweep(): Promise<void> {
  await worker.scheduled(createScheduledController({ scheduledTime: new Date(), cron: '0 6 * * *' }), env)
}
