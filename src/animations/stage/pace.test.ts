import { describe, expect, it } from 'vitest'
import { createPace } from './pace'

const run = (pace: ReturnType<typeof createPace>, step: number, frames: number, from = 0) =>
  Array.from({ length: frames }, (_, i) => pace.tick(from + i * step)).filter((ratio) => ratio !== null)

describe('ritmo da cena', () => {
  it('mantém a nitidez quando o aparelho dá conta', () => {
    expect(run(createPace(2), 16.7, 400)).toEqual([])
  })

  it('baixa a nitidez aos poucos em aparelho lento, até um limite', () => {
    const ratios = run(createPace(2), 40, 600)
    expect(ratios[0]).toBeCloseTo(1.6)
    expect(ratios.at(-1)).toBe(0.9)
    expect(ratios.length).toBeLessThan(6)
  })

  it('não confunde uma pausa com lentidão', () => {
    expect(run(createPace(2), 1000, 200)).toEqual([])
  })
})
