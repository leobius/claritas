import { describe, expect, it } from 'vitest'
import { DEVOTION_OPTIONS, devotionById, devotionSearchFields } from './devotions'

describe('opções de devoção', () => {
  it('inclui os santos com página e as celebrações com pintura', () => {
    expect(devotionById('nossa-senhora-de-guadalupe')?.saintId).toBe('nossa-senhora-de-guadalupe')
    expect(DEVOTION_OPTIONS.length).toBeGreaterThan(100)
    expect(devotionById('santa-luzia')?.arte).toBeDefined()
    expect(devotionById('santa-luzia')?.nome).toBe('Santa Luzia')
    expect(devotionById('santa-luzia')?.dataFesta).toBe('13 de dezembro')
  })

  it('não repete opções', () => {
    const ids = DEVOTION_OPTIONS.map((o) => o.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('devolve undefined sem id ou com id desconhecido', () => {
    expect(devotionById(null)).toBeUndefined()
    expect(devotionById('x')).toBeUndefined()
  })
})

describe('busca de devoção', () => {
  it('inclui nome, data e padroado nos campos', () => {
    const guadalupe = devotionById('nossa-senhora-de-guadalupe')
    expect(guadalupe).toBeDefined()
    if (guadalupe) expect(devotionSearchFields(guadalupe).join(' ')).toContain('dezembro')
  })
})
