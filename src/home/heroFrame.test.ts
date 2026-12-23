import { describe, expect, it } from 'vitest'
import { heroFrame } from './heroFrame'

const BOX = { width: 400, height: 300 }

describe('enquadramento da pintura no topo de Hoje', () => {
  it('põe o rosto na parte da pintura que o texto não cobre', () => {
    const frame = heroFrame({ width: 600, height: 1400 }, BOX, [55, 34])

    const shownHeight = 1400 * (400 / 600)
    const [, y] = frame.split(' ').map(Number.parseFloat)
    const faceAt = shownHeight * 0.34 + y
    expect(faceAt / BOX.height).toBeCloseTo(0.42, 1)
  })

  it('não deixa faixa vazia quando o rosto está na beira da pintura', () => {
    expect(heroFrame({ width: 400, height: 600 }, BOX, [50, 2])).toBe('0px 0px')
    expect(heroFrame({ width: 400, height: 600 }, BOX, [50, 98])).toBe('0px -300px')
  })

  it('numa pintura deitada, centra o rosto na largura', () => {
    expect(heroFrame({ width: 1200, height: 300 }, BOX, [50, 40])).toBe('-400px 0px')
    expect(heroFrame({ width: 1200, height: 300 }, BOX, [0, 40])).toBe('0px 0px')
  })
})
