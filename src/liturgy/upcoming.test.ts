import { describe, expect, it } from 'vitest'
import { utc } from './dates'
import { daysAwayLabel, longDate, weekLabel, weekLine } from './labels'
import { daysToFeast, nextMajorFeast, nextOccurrence, nominalFeast } from './upcoming'

describe('próximas celebrações', () => {
  it('encontra a festa no próprio dia', () => {
    const found = nextOccurrence('nossa-senhora-de-guadalupe', utc(2026, 12, 12))
    expect(found?.daysAway).toBe(0)
  })

  it('encontra a próxima ocorrência no ano seguinte', () => {
    const found = nextOccurrence('santa-luzia', utc(2026, 12, 14))
    expect(found?.day.key).toBe('2027-12-13')
  })

  it('calcula a data própria da festa mesmo quando o domingo a impede', () => {
    expect(nominalFeast('santa-luzia', utc(2026, 12, 12))?.daysAway).toBe(1)
    expect(nominalFeast('santa-luzia', utc(2026, 12, 14))?.date.getUTCFullYear()).toBe(2027)
    expect(nominalFeast('pascoa', utc(2026, 12, 12))).toBeUndefined()
  })

  it('conta os dias pela data própria, ou pela transferida quando a Igreja muda a festa', () => {
    expect(daysToFeast('santa-luzia', utc(2026, 12, 12))).toBe(1)
    expect(daysToFeast('santa-luzia', utc(2026, 12, 13))).toBe(0)
    expect(daysToFeast('sao-jose', utc(2026, 12, 26))).toBe(83)
    expect(daysToFeast('sao-jose', utc(2028, 3, 19))).toBe(1)
    expect(daysToFeast('sao-jose', utc(2028, 3, 20))).toBe(0)
    expect(daysToFeast('inexistente', utc(2026, 12, 12))).toBeUndefined()
  })

  it('devolve undefined para celebração inexistente', () => {
    expect(nextOccurrence('inexistente', utc(2026, 12, 12))).toBeUndefined()
  })

  it('a próxima grande festa depois de 12 de dezembro é o Natal ou antes dele', () => {
    const found = nextMajorFeast(utc(2026, 12, 12))
    expect(found).toBeDefined()
    expect(found!.daysAway).toBeGreaterThan(0)
    expect(found!.day.date.getTime()).toBeLessThanOrEqual(utc(2026, 12, 25).getTime())
    expect(['solenidade', 'festa']).toContain(found!.day.celebration?.rank)
  })
})

describe('rótulos', () => {
  it('formata datas e distâncias', () => {
    expect(longDate(utc(2026, 12, 12))).toBe('Sábado, 12 de dezembro')
    expect(daysAwayLabel(0)).toBe('Hoje')
    expect(daysAwayLabel(1)).toBe('Amanhã')
    expect(daysAwayLabel(9)).toBe('Em 9 dias')
    expect(weekLabel(2)).toBe('2ª semana')
    expect(weekLabel(0)).toBeUndefined()
    expect(weekLine('advento', 2)).toBe('2ª Semana do Advento')
    expect(weekLine('natal', 0)).toBe('Tempo do Natal')
  })
})
