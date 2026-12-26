import { describe, expect, it } from 'vitest'
import { isSaved, loadSaved, parseSaved, persistSaved, savedOfType, toggleSaved } from './saved'
import { memoryStore } from './store'

const NOW = new Date('2026-12-12T10:00:00Z')

describe('salvos', () => {
  it('ignora dados inválidos e itens repetidos', () => {
    expect(parseSaved({})).toEqual([])
    const items = parseSaved([
      { type: 'oracao', id: 'pai-nosso', savedAt: '2026-12-01T00:00:00Z' },
      { type: 'oracao', id: 'pai-nosso', savedAt: '2026-12-02T00:00:00Z' },
      { type: 'livro', id: 'x' },
      { type: 'santo', id: '' },
      { type: 'salmo', id: 'salmo-23', savedAt: 'ontem' },
    ])
    expect(items).toHaveLength(2)
    expect(items[1].savedAt).toBe(new Date(0).toISOString())
  })

  it('salva no topo e remove ao alternar de novo', () => {
    const once = toggleSaved([], 'salmo', 'salmo-23', NOW)
    expect(once).toEqual([{ type: 'salmo', id: 'salmo-23', savedAt: NOW.toISOString() }])
    const twice = toggleSaved(once, 'oracao', 'ave-maria', NOW)
    expect(twice[0].id).toBe('ave-maria')
    expect(isSaved(twice, 'salmo', 'salmo-23')).toBe(true)
    expect(toggleSaved(twice, 'salmo', 'salmo-23', NOW)).toHaveLength(1)
    expect(once).toHaveLength(1)
  })

  it('guarda também versículos e parágrafos do Catecismo', () => {
    const items = toggleSaved(toggleSaved([], 'passagem', 'Jo 3,16-17', NOW), 'catecismo', '1324', NOW)
    expect(parseSaved(JSON.parse(JSON.stringify(items)))).toEqual(items)
  })

  it('distingue o tipo', () => {
    const items = toggleSaved([], 'santo', 'x', NOW)
    expect(isSaved(items, 'oracao', 'x')).toBe(false)
    expect(savedOfType(items, 'santo')).toHaveLength(1)
  })

  it('salva e carrega do armazenamento', () => {
    const store = memoryStore()
    const items = toggleSaved([], 'santo', 'nossa-senhora-de-guadalupe', NOW)
    persistSaved(items, store)
    expect(loadSaved(store)).toEqual(items)
  })
})
