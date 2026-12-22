import { describe, expect, it } from 'vitest'
import { liturgicalDay } from './calendar'
import { fromIsoKey } from './dates'
import { rankLabel } from './labels'

function labelOn(key: string): string | undefined {
  const { celebration } = liturgicalDay(fromIsoKey(key))
  return celebration && rankLabel(celebration)
}

describe('rankLabel', () => {
  it('não chama de solenidade os dias que não são', () => {
    expect(labelOn('2027-02-10')).toBe('Início da Quaresma')
    expect(labelOn('2027-03-21')).toBe('Início da Semana Santa')
    expect(labelOn('2027-03-25')).toBe('Semana Santa')
    expect(labelOn('2027-03-26')).toBe('Tríduo Pascal')
    expect(labelOn('2027-03-27')).toBe('Tríduo Pascal')
  })

  it('mantém o grau das outras celebrações', () => {
    expect(labelOn('2027-03-28')).toBe('Solenidade')
    expect(labelOn('2026-12-26')).toBe('Festa')
  })
})
