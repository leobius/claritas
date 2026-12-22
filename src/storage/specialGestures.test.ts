import { describe, expect, it } from 'vitest'
import { loadGestures, parseGestures, persistGestures, toggleGesture } from './specialGestures'
import { memoryStore } from './store'

describe('gestos do especial', () => {
  it('marca e desmarca sem misturar um ano com o outro', () => {
    const first = toggleGesture({}, 'natal:2026', 'estrela')
    const second = toggleGesture(first, 'natal:2027', 'pastores')
    expect(second).toEqual({ 'natal:2026': ['estrela'], 'natal:2027': ['pastores'] })
    expect(toggleGesture(second, 'natal:2026', 'estrela')['natal:2026']).toEqual([])
    expect(first).toEqual({ 'natal:2026': ['estrela'] })
  })

  it('guarda no aparelho e ignora dados estragados', () => {
    const store = memoryStore()
    persistGestures({ a: ['x'] }, store)
    expect(loadGestures(store)).toEqual({ a: ['x'] })
    expect(parseGestures({ a: ['x', 'x', 3], b: 'nada' })).toEqual({ a: ['x'] })
    expect(parseGestures('lixo')).toEqual({})
  })
})
