import { describe, expect, it } from 'vitest'
import { DEFAULT_PREFERENCES, markTourSeen, parsePreferences, resetTours } from '../storage/preferences'
import { placeCard } from './tourPlacement'
import { tourKey, tourPlace, TOURS, tourSteps } from './tours'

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

  it('o passeio espera a aba estar à vista, na parte que ele explica', () => {
    const open = { isMenuOpen: false, isCovered: false } as const
    expect(tourPlace({ ...open, tab: 'missario' })).toBe('missario')
    expect(tourPlace({ ...open, tab: 'missario', parte: 'dia' })).toBe('missario')
    expect(tourPlace({ ...open, tab: 'missario', parte: 'caderno' })).toBeNull()
    expect(tourPlace({ ...open, tab: 'oracoes', parte: 'novenas' })).toBe('oracoes')
    expect(tourPlace({ ...open, tab: 'santos', isCovered: true })).toBeNull()
    expect(tourPlace({ tab: 'santos', isMenuOpen: true, isCovered: true })).toBe('menu')
  })

  it('o balão vai para baixo, para cima ou para o rodapé conforme o espaço', () => {
    expect(placeCard({ top: 100, bottom: 200 }, 150, 800)).toEqual({ top: 216 })
    expect(placeCard({ top: 600, bottom: 700 }, 150, 800)).toEqual({ bottom: 216 })
    expect(placeCard({ top: 50, bottom: 760 }, 150, 800)).toEqual({ bottom: 16 })
    expect(placeCard(null, 150, 800)).toEqual({ bottom: 16 })
  })

  it('quem já fez o passeio do menu vê só o que entrou depois', () => {
    expect(tourSteps('menu', [])).toBe(TOURS.menu)
    const news = tourSteps('menu', ['hoje:2', 'menu:2'])
    expect(news.length).toBeGreaterThan(0)
    expect(news.length).toBeLessThan(TOURS.menu.length)
    expect(tourKey('menu')).toBe('menu:3')
  })

  it('lembra as abas já vistas e permite rever', () => {
    const seen = markTourSeen(markTourSeen(DEFAULT_PREFERENCES, 'hoje'), 'hoje')
    expect(seen.toursSeen).toEqual(['hoje'])
    expect(parsePreferences(JSON.parse(JSON.stringify(seen))).toursSeen).toEqual(['hoje'])
    expect(resetTours(seen).toursSeen).toEqual([])
    expect(parsePreferences({ toursSeen: 'x' }).toursSeen).toEqual([])
  })
})
