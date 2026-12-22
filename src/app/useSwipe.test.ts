import { describe, expect, it } from 'vitest'
import { swipeDirection } from './useSwipe'

describe('arrastar para o lado', () => {
  it('para a esquerda avança e para a direita volta', () => {
    expect(swipeDirection(-80, 5)).toBe(1)
    expect(swipeDirection(80, -5)).toBe(-1)
  })

  it('ignora toque curto e rolagem para baixo', () => {
    expect(swipeDirection(-20, 0)).toBe(0)
    expect(swipeDirection(-60, 90)).toBe(0)
  })
})
