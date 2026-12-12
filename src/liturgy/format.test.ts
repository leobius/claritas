import { describe, expect, it } from 'vitest'
import { calendarLabel } from './format'
import { monthDays } from './calendar'

describe('calendarLabel', () => {
  it.each([
    ['São Francisco Xavier', 'S. Francisco Xavier'],
    ['Santa Bárbara', 'S. Bárbara'],
    ['Nossa Senhora de Guadalupe', 'N. Sra. de Guadalupe'],
    ['Santos Inocentes, mártires', 'Ss. Inocentes'],
    ['São Simão e São Judas Tadeu', 'S. Simão e S. Judas Tadeu'],
    ['Santo André Dung-Lac e companheiros', 'S. André Dung-Lac e comp.'],
    ['Santa Teresa Benedita da Cruz (Edith Stein)', 'S. Teresa Benedita da Cruz'],
    ['Bem-aventurada Virgem Maria', 'Virgem Maria'],
    ['Natal do Senhor', 'Natal do Senhor'],
    ['Imaculada Conceição de Nossa Senhora', 'Imaculada Conceição de N. Sra.'],
  ])('%s → %s', (name, label) => {
    expect(calendarLabel(name)).toBe(label)
  })

  it('nenhum rótulo do ano fica longo demais para a célula', () => {
    const longos = Array.from({ length: 12 }, (_, m) => monthDays(2027, m))
      .flat()
      .map((d) => d.celebration ?? d.commemorations[0])
      .filter((c) => c !== undefined)
      .map((c) => calendarLabel(c.name))
      .filter((label) => label.length > 46)
    expect(longos).toEqual([])
  })
})
