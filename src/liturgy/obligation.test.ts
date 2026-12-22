import { describe, expect, it } from 'vitest'
import { massObligations } from './obligation'

const ids = (from: string, to: string) => massObligations(from, to).map((day) => [day.key, day.celebration?.id ?? 'domingo'])

describe('dias de preceito no Brasil', () => {
  it('lista os domingos e as solenidades de preceito entre o Natal e a Epifania', () => {
    expect(ids('2026-12-22', '2027-01-06')).toEqual([
      ['2026-12-25', 'natal'],
      ['2026-12-27', 'sagrada-familia'],
      ['2027-01-01', 'santa-maria-mae-de-deus'],
      ['2027-01-03', 'epifania'],
    ])
  })

  it('fora dos domingos, 2027 tem só quatro dias de preceito', () => {
    const weekdays = massObligations('2027-01-01', '2027-12-31').filter((day) => !day.isSunday)
    expect(weekdays.map((day) => day.celebration?.id)).toEqual(['santa-maria-mae-de-deus', 'corpus-christi', 'imaculada-conceicao', 'natal'])
  })
})
