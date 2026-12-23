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

  it('troca a página de cima sem crescer a pilha', () => {
    const story = openPage(openPage(INITIAL_NAV, { kind: 'santo', id: 'x' }), { kind: 'encontro', id: 'x' })
    expect(replacePage(story, { kind: 'santo', id: 'y' }).stack).toEqual([{ kind: 'santo', id: 'x' }, { kind: 'santo', id: 'y' }])
    expect(replacePage(story, { kind: 'santo', id: 'x' }).stack).toEqual([{ kind: 'santo', id: 'x' }])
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
