import { describe, expect, it } from 'vitest'
import { seededRandom, stableHash, stableShuffle } from './random'

describe('acaso que se repete', () => {
  it('o mesmo texto dá sempre o mesmo número', () => {
    expect(stableHash('santa-monica')).toBe(stableHash('santa-monica'))
    expect(stableHash('santa-monica')).not.toBe(stableHash('santo-agostinho'))
  })

  it('a mesma semente dá a mesma sequência, entre 0 e 1', () => {
    const a = seededRandom('x')
    const b = seededRandom('x')
    const first = Array.from({ length: 50 }, () => a())
    expect(first).toEqual(Array.from({ length: 50 }, () => b()))
    expect(Math.min(...first)).toBeGreaterThanOrEqual(0)
    expect(Math.max(...first)).toBeLessThan(1)
    expect(new Set(first).size).toBeGreaterThan(45)
  })

  it('embaralha sem perder ninguém e sem mexer na lista original', () => {
    const list = ['a', 'b', 'c', 'd', 'e', 'f']
    const shuffled = stableShuffle(list, (item) => item)
    expect([...shuffled].sort()).toEqual(list)
    expect(list).toEqual(['a', 'b', 'c', 'd', 'e', 'f'])
    expect(stableShuffle([...list].reverse(), (item) => item)).toEqual(shuffled)
  })
})
