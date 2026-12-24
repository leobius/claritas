import { describe, expect, it } from 'vitest'
import { canChildArrive, withChildInCrib } from './crib'

const KEY = 'natal-e-ano-novo:2026'

describe('presépio da casa', () => {
  it('o Menino chega a partir das 18h do dia 24', () => {
    expect(canChildArrive('2026-12-24', '2026-12-24', 17)).toBe(false)
    expect(canChildArrive('2026-12-24', '2026-12-24', 18)).toBe(true)
    expect(canChildArrive('2026-12-24', '2026-12-25', 9)).toBe(true)
  })

  it('colocado na ceia, fica também no presépio, junto do que já havia', () => {
    expect(withChildInCrib({ [KEY]: ['familia'] }, '2026-12-24', 21)).toEqual({ [KEY]: ['familia', 'menino'] })
    expect(withChildInCrib({}, '2027-01-02', 10)).toEqual({ [KEY]: ['menino'] })
  })

  it('ensaiar a ceia antes da noite santa, ou fora do tempo, não muda o presépio', () => {
    const gestures = { [KEY]: ['familia'] }
    expect(withChildInCrib(gestures, '2026-12-24', 15)).toBe(gestures)
    expect(withChildInCrib(gestures, '2026-12-20', 21)).toBe(gestures)
    expect(withChildInCrib(gestures, '2026-08-10', 21)).toBe(gestures)
  })

  it('colocar de novo não repete', () => {
    const gestures = { [KEY]: ['menino'] }
    expect(withChildInCrib(gestures, '2026-12-24', 22)).toBe(gestures)
  })
})
