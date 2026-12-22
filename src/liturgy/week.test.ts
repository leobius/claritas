import { describe, expect, it } from 'vitest'
import { weekOf } from './week'

describe('semana litúrgica', () => {
  it('vai de domingo a sábado e contém o dia pedido', () => {
    const week = weekOf('2027-01-19')
    expect(week.map((day) => day.key)).toEqual(['2027-01-17', '2027-01-18', '2027-01-19', '2027-01-20', '2027-01-21', '2027-01-22', '2027-01-23'])
    expect(week[0].isSunday).toBe(true)
  })

  it('atravessa a virada do ano', () => {
    expect(weekOf('2027-01-01')[0].key).toBe('2026-12-27')
  })
})
