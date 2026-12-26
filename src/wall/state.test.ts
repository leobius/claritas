import { describe, expect, it } from 'vitest'
import type { Intention } from '../cloud/contract'
import { EMPTY_WALL, itemsOf, withAnswer, withCommentCount, withCount, withFirstPage, withNextPage, withoutAuthor, withoutIntention, withPublished, withReaction } from './state'

function intention(id: string, extra: Partial<Intention> = {}): Intention {
  return { id, texto: `Pedido ${id}`, autor: { id: 'ana', nome: 'Ana' }, criadaEm: '2027-01-01T12:00:00Z', acabaEm: '2027-01-31T12:00:00Z', minha: false, coracoes: 0, oracoes: 3, comentarios: 0, minhas: [], ...extra }
}

const ids = (state: typeof EMPTY_WALL, feed: 'todas' | 'minhas' = 'todas') => itemsOf(state, feed).map((item) => item.id)
const wall = withFirstPage(EMPTY_WALL, 'todas', { itens: [intention('a'), intention('b', { autor: null })], proximo: 'b' })

describe('listas do mural', () => {
  it('a página seguinte entra no fim, sem repetir pedido', () => {
    const next = withNextPage(wall, 'todas', { itens: [intention('b'), intention('c')], proximo: null }, 'b')
    expect(ids(next)).toEqual(['a', 'b', 'c'])
    expect(next.feeds.todas.next).toBeNull()
  })

  it('a página pedida antes de a lista ser trocada não abre um buraco nela', () => {
    const reloaded = withFirstPage(wall, 'todas', { itens: [intention('z'), intention('a')], proximo: 'a' })
    expect(withNextPage(reloaded, 'todas', { itens: [intention('c')], proximo: null }, 'b')).toBe(reloaded)
  })

  it('abrir de novo troca a lista pela mais nova', () => {
    expect(ids(withFirstPage(wall, 'todas', { itens: [intention('z')], proximo: null }))).toEqual(['z'])
  })

  it('o pedido publicado vai para o alto, só nas listas que já abriram', () => {
    const next = withPublished(wall, intention('novo', { minha: true }))
    expect(ids(next)).toEqual(['novo', 'a', 'b'])
    expect(next.feeds.minhas).toEqual(EMPTY_WALL.feeds.minhas)
  })

  it('tirar um pedido ou uma pessoa limpa todas as listas', () => {
    expect(ids(withoutIntention(wall, 'a'))).toEqual(['b'])
    expect(ids(withoutAuthor(wall, 'ana'))).toEqual(['b'])
  })

  it('não muda o estado que recebeu', () => {
    withReaction(wall, 'a', 'rezei', true)
    withoutIntention(wall, 'a')
    expect(ids(wall)).toEqual(['a', 'b'])
    expect(wall.byId.a.minhas).toEqual([])
  })
})

describe('resposta que saiu do servidor antes do que a pessoa fez', () => {
  const page = { itens: [intention('a'), intention('b')], proximo: null }
  const open = (state: typeof EMPTY_WALL, mark: number) => withAnswer(state, mark, (current) => withFirstPage(current, 'todas', page))

  it('o pedido publicado enquanto o mural abria aparece no alto', () => {
    const published = withPublished(EMPTY_WALL, intention('novo', { minha: true }))
    expect(published.feeds.todas.isReady).toBe(false)
    expect(ids(open(published, 0))).toEqual(['novo', 'a', 'b'])
  })

  it('se a resposta já traz o pedido, ele não se repete nem perde o que mudou', () => {
    const fresh = { itens: [intention('novo', { comentarios: 2 }), intention('a')], proximo: null }
    const next = withAnswer(withPublished(EMPTY_WALL, intention('novo')), 0, (current) => withFirstPage(current, 'todas', fresh))
    expect(ids(next)).toEqual(['novo', 'a'])
    expect(next.byId.novo.comentarios).toBe(2)
  })

  it('o que foi apagado, denunciado ou bloqueado no meio não volta', () => {
    expect(ids(open(withoutIntention(wall, 'a'), 0))).toEqual(['b'])
    expect(ids(open(withoutAuthor(wall, 'ana'), 0))).toEqual([])
    expect(ids(open(withoutIntention(withPublished(wall, intention('novo')), 'novo'), 0))).toEqual(['a', 'b'])
  })

  it('a oração marcada no meio continua marcada', () => {
    expect(open(withReaction(wall, 'a', 'rezei', true), 0).byId.a).toMatchObject({ oracoes: 4, minhas: ['rezei'] })
  })

  it('o que veio antes do pedido ao servidor não é refeito', () => {
    const blocked = withoutAuthor(wall, 'ana')
    expect(ids(open(blocked, blocked.done.length))).toEqual(['a', 'b'])
  })
})

describe('reações', () => {
  it('o toque conta na hora, e repetir não conta duas vezes', () => {
    const once = withReaction(wall, 'a', 'rezei', true)
    expect(once.byId.a).toMatchObject({ oracoes: 4, minhas: ['rezei'] })
    expect(withReaction(once, 'a', 'rezei', true)).toEqual(once)
    expect(withReaction(once, 'a', 'rezei', false).byId.a).toMatchObject({ oracoes: 3, minhas: [] })
  })

  it('a resposta do coração não desfaz a oração que ainda está a caminho', () => {
    const both = withReaction(withReaction(wall, 'a', 'coracao', true), 'a', 'rezei', true)
    const answered = withCount(both, 'a', 'coracao', { coracoes: 9, oracoes: 3, minhas: ['coracao'] })
    expect(answered.byId.a).toMatchObject({ coracoes: 9, oracoes: 4 })
    expect([...answered.byId.a.minhas].toSorted()).toEqual(['coracao', 'rezei'])
  })

  it('ignora um pedido que já saiu da vista', () => {
    expect(withReaction(wall, 'nada', 'rezei', true)).toBe(wall)
    expect(withCommentCount(wall, 'nada', 2)).toBe(wall)
  })
})
