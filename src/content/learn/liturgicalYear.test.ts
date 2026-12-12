import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, utc } from '../../liturgy/dates'
import { COLORS, YEAR_PARTS, liturgicalYearMap } from './liturgicalYear'

const SEASON_OF_PART = { advento: 'advento', natal: 'natal', 'comum-1': 'comum', quaresma: 'quaresma', triduo: 'triduo', pascoa: 'pascoa', 'comum-2': 'comum' } as const

describe('o mapa do ano litúrgico', () => {
  it('começa no 1º Domingo do Advento e cobre o ano sem buracos', () => {
    const map = liturgicalYearMap(utc(2026, 12, 12))
    expect(map.start).toEqual(utc(2026, 11, 29))
    expect(map.end).toEqual(utc(2027, 11, 28))
    expect(map.segments.reduce((sum, s) => sum + s.days, 0)).toBe(map.days)
    map.segments.forEach((s, i) => {
      if (i > 0) expect(s.start).toEqual(map.segments[i - 1].end)
      expect(s.days).toBeGreaterThan(0)
    })
    expect(map.current).toBe('advento')
    expect(map.today).toBe(13)
  })

  it('antes do Advento, o ano é o que começou no Advento anterior', () => {
    const map = liturgicalYearMap(utc(2026, 11, 28))
    expect(map.start).toEqual(utc(2025, 11, 30))
    expect(map.current).toBe('comum-2')
  })

  it('cada trecho bate com o tempo litúrgico do calendário', () => {
    const map = liturgicalYearMap(utc(2026, 12, 12))
    for (const s of map.segments) {
      for (let d = 0; d < s.days; d += 3) {
        expect(liturgicalDay(addDays(s.start, d)).season).toBe(SEASON_OF_PART[s.part.id])
      }
    }
  })

  it('todos os tempos e cores trazem fonte e explicação', () => {
    expect(YEAR_PARTS).toHaveLength(7)
    for (const part of YEAR_PARTS) {
      expect(part.fonte.length).toBeGreaterThan(10)
      expect(part.texto.length).toBeGreaterThan(0)
    }
    expect(COLORS.map((c) => c.cor).sort()).toEqual(['branco', 'preto', 'rosa', 'roxo', 'verde', 'vermelho'])
  })
})
