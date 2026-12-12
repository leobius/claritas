import { describe, expect, it } from 'vitest'
import { DEVOTION_OPTIONS, devotionById } from './devotions'

describe('opções de devoção', () => {
  it('inclui os santos com página e as celebrações com pintura', () => {
    expect(DEVOTION_OPTIONS[0].saintId).toBe('nossa-senhora-de-guadalupe')
    expect(devotionById('santa-luzia')?.arte).toBeDefined()
    expect(devotionById('santa-luzia')?.nome).toBe('Santa Luzia')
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
