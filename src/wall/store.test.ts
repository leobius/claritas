import { describe, expect, it, vi } from 'vitest'
import { withFirstPage } from './state'
import { createWallStore } from './store'

const page = { itens: [], proximo: null }

describe('memória do mural', () => {
  it('trocar de conta esquece o que a anterior via', () => {
    const store = createWallStore()
    store.enter('ana')
    store.change('ana', (wall) => withFirstPage(wall, 'todas', page))
    store.wishToComment('pedido')
    store.enter('bia')
    expect(store.read().wall.feeds.todas.isReady).toBe(false)
    expect(store.read().toComment).toBeNull()
  })

  it('ignora a resposta que chega depois da troca de conta', () => {
    const store = createWallStore()
    store.enter('bia')
    store.change('ana', (wall) => withFirstPage(wall, 'todas', page))
    expect(store.read().wall.feeds.todas.isReady).toBe(false)
  })

  it('avisa quem escuta só quando algo muda', () => {
    const store = createWallStore()
    const listener = vi.fn()
    const stop = store.subscribe(listener)
    store.enter('ana')
    store.enter('ana')
    store.change('ana', (wall) => wall)
    expect(listener).toHaveBeenCalledTimes(1)
    stop()
    store.tell('Pronto')
    expect(listener).toHaveBeenCalledTimes(1)
  })
})
