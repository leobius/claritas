import { describe, expect, it } from 'vitest'
import { currentPage, goBack, INITIAL_NAV, openPage, replacePage, selectTab } from './routes'

describe('navegação', () => {
  it('abre páginas por cima da aba e volta uma de cada vez', () => {
    const a = openPage(INITIAL_NAV, { kind: 'salvos' })
    const b = openPage(a, { kind: 'oracao', id: 'ave-maria' })
    expect(currentPage(b)).toEqual({ kind: 'oracao', id: 'ave-maria' })
    expect(goBack(b)).toEqual(a)
    expect(INITIAL_NAV.stack).toHaveLength(0)
  })

  it('não empilha a mesma página duas vezes seguidas', () => {
    const a = openPage(INITIAL_NAV, { kind: 'santo', id: 'x' })
    expect(openPage(a, { kind: 'santo', id: 'x' })).toBe(a)
    expect(openPage(a, { kind: 'santo', id: 'y' }).stack).toHaveLength(2)
  })

  it('ir e voltar entre o santo e a novena não empilha páginas', () => {
    const saint = openPage(INITIAL_NAV, { kind: 'santo', id: 'santa-rita-de-cassia' })
    const novena = openPage(saint, { kind: 'oracao', id: 'novena-santa-rita' })
    expect(openPage(novena, { kind: 'santo', id: 'santa-rita-de-cassia' })).toEqual(saint)
    const search = openPage(openPage(INITIAL_NAV, { kind: 'buscar', texto: 'rita' }), { kind: 'santo', id: 'x' })
    expect(openPage(search, { kind: 'buscar', texto: 'paz' }).stack).toHaveLength(3)
  })

  it('troca a página de cima sem crescer a pilha', () => {
    const story = openPage(openPage(INITIAL_NAV, { kind: 'santo', id: 'x' }), { kind: 'encontro', id: 'x' })
    expect(replacePage(story, { kind: 'santo', id: 'y' }).stack).toEqual([{ kind: 'santo', id: 'x' }, { kind: 'santo', id: 'y' }])
    expect(replacePage(story, { kind: 'santo', id: 'x' }).stack).toEqual([{ kind: 'santo', id: 'x' }])
  })

  it('ao passar para o capítulo de outro livro, voltar leva aos capítulos desse livro', () => {
    const genesis = openPage(openPage(INITIAL_NAV, { kind: 'livro', id: 'Gn' }), { kind: 'capitulo', id: 'Gn 50' })
    expect(replacePage(genesis, { kind: 'capitulo', id: 'Ex 1' }).stack).toEqual([{ kind: 'livro', id: 'Ex' }, { kind: 'capitulo', id: 'Ex 1' }])
    expect(replacePage(genesis, { kind: 'livro', id: 'Gn' }).stack).toEqual([{ kind: 'livro', id: 'Gn' }])
  })

  it('no Catecismo, voltar leva ao tema da seção que se lê', () => {
    const reading = openPage(openPage(INITIAL_NAV, { kind: 'catecismo-tema', id: '1322' }), { kind: 'paragrafo', id: '1406' })
    expect(replacePage(reading, { kind: 'paragrafo', id: '1420' }).stack).toEqual([{ kind: 'catecismo-tema', id: '1420' }, { kind: 'paragrafo', id: '1420' }])
  })

  it('trocar de aba limpa as páginas abertas', () => {
    const a = openPage(INITIAL_NAV, { kind: 'terco' })
    expect(selectTab(a, 'oracoes')).toEqual({ tab: 'oracoes', stack: [] })
  })

  it('abre uma aba direto numa parte, e abrir de novo conta como visita nova', () => {
    const first = selectTab(INITIAL_NAV, 'missario', { parte: 'caderno' })
    expect(first).toMatchObject({ tab: 'missario', view: { parte: 'caderno' }, stack: [] })
    const second = selectTab(first, 'missario', { parte: 'caderno' })
    expect(second.visit).not.toBe(first.visit)
    expect(selectTab(second, 'missario')).toBe(second)
    expect(selectTab(second, 'aprender').view).toBeUndefined()
  })

  it('o voltar leva para Hoje e depois sai do app', () => {
    const tab = selectTab(INITIAL_NAV, 'missario')
    expect(goBack(tab)).toEqual(INITIAL_NAV)
    expect(goBack(INITIAL_NAV)).toBeNull()
  })
})
