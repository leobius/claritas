import { describe, expect, it } from 'vitest'
import { dayOfFeast, groupByFeastMonth, groupLabel, monthOfFeast, MOVABLE_GROUP } from './feastDate'

describe('data da festa', () => {
  it('lê o mês e o dia do texto', () => {
    expect(monthOfFeast('12 de dezembro')).toBe(11)
    expect(monthOfFeast('19 de Março')).toBe(2)
    expect(dayOfFeast('1º de janeiro')).toBe(1)
    expect(monthOfFeast('Domingo depois de Pentecostes')).toBe(MOVABLE_GROUP)
  })

  it('agrupa por mês na ordem do ano e ordena pelo dia', () => {
    const groups = groupByFeastMonth(['13 de dezembro', '19 de março', '3 de dezembro', 'móvel'], (x) => x)
    expect(groups.map(([m]) => m)).toEqual([2, 11, MOVABLE_GROUP])
    expect(groups[1][1]).toEqual(['3 de dezembro', '13 de dezembro'])
  })

  it('dá nome aos grupos', () => {
    expect(groupLabel(0)).toBe('Janeiro')
    expect(groupLabel(MOVABLE_GROUP)).toBe('Festas móveis')
  })
})
