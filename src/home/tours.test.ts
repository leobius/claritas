import { describe, expect, it } from 'vitest'
import { DEFAULT_PREFERENCES, markTourSeen, parsePreferences, resetTours } from '../storage/preferences'
import { placeCard } from './tourPlacement'
import { TOURS } from './tours'

describe('tutorial guiado', () => {
  it('cada aba tem passos com destaque e texto', () => {
    for (const steps of Object.values(TOURS)) {
      expect(steps.length).toBeGreaterThan(0)
      for (const step of steps) {
        expect(step.focus.length).toBeGreaterThan(0)
        expect(step.text).not.toMatch(/\b(missa|igreja)\b/)
      }
    }
  })

  it('o balão vai para baixo, para cima ou para o rodapé conforme o espaço', () => {
    expect(placeCard({ top: 100, bottom: 200 }, 150, 800)).toEqual({ top: 216 })
    expect(placeCard({ top: 600, bottom: 700 }, 150, 800)).toEqual({ bottom: 216 })
    expect(placeCard({ top: 50, bottom: 760 }, 150, 800)).toEqual({ bottom: 16 })
    expect(placeCard(null, 150, 800)).toEqual({ bottom: 16 })
  })

  it('lembra as abas já vistas e permite rever', () => {
    const seen = markTourSeen(markTourSeen(DEFAULT_PREFERENCES, 'hoje'), 'hoje')
    expect(seen.toursSeen).toEqual(['hoje'])
    expect(parsePreferences(JSON.parse(JSON.stringify(seen))).toursSeen).toEqual(['hoje'])
    expect(resetTours(seen).toursSeen).toEqual([])
    expect(parsePreferences({ toursSeen: 'x' }).toursSeen).toEqual([])
  })
})
