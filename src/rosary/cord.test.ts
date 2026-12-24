import { describe, expect, it } from 'vitest'
import { rosaryWalk } from '../content/learn/rosaryWalk'
import { decadeWalk, placeAt } from '../livingRosary/places'
import { ROSARY_MYSTERIES } from '../prayers'
import { beadIndex, cordOf, hangAt } from './cord'

const WALK = rosaryWalk(ROSARY_MYSTERIES[0])

describe('as contas que passam pelos dedos', () => {
  it('seguem a ordem do terço de verdade, da cruz à cruz', () => {
    const kinds = cordOf(WALK).map(({ kind }) => kind)
    expect(kinds.slice(0, 8)).toEqual(['cruz', 'grande', 'pequena', 'pequena', 'pequena', 'corrente', 'grande', 'pequena'])
    expect(kinds.filter((kind) => kind === 'pequena')).toHaveLength(53)
    expect(kinds.filter((kind) => kind === 'grande')).toHaveLength(6)
    expect(kinds.slice(-2)).toEqual(['medalha', 'cruz'])
  })

  it('cada passo tem a sua conta, e mistério e Pai-Nosso ficam na mesma', () => {
    const cord = cordOf(WALK)
    expect(beadIndex(cord, 0)).toBe(0)
    expect(beadIndex(cord, 1)).toBe(0)
    expect(beadIndex(cord, 7)).toBe(beadIndex(cord, 8))
    expect(beadIndex(cord, WALK.length - 1)).toBe(cord.length - 1)
  })

  it('uma dezena sozinha tem uma conta grande e dez pequenas', () => {
    const place = placeAt(4)
    if (!place) throw new Error('lugar 4')
    expect(cordOf(decadeWalk(place)).map(({ kind }) => kind)).toEqual(['cruz', 'grande', ...Array<string>(10).fill('pequena'), 'cruz'])
  })

  it('a conta de agora fica no ponto mais baixo, e as outras sobem para os lados', () => {
    expect(hangAt(0)).toEqual({ x: 0, y: 0 })
    expect(hangAt(3).x).toBeGreaterThan(0)
    expect(hangAt(3).y).toBeLessThan(0)
    expect(hangAt(-3).x).toBeCloseTo(-hangAt(3).x)
  })
})
