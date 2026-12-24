import { describe, expect, it } from 'vitest'
import { writingDay } from './writingDay'

const HOUR = 3_600_000
const BEFORE_MIDNIGHT = new Date('2026-12-24T23:40:00-03:00').getTime()

describe('o dia do caderno', () => {
  it('quem não escreveu nada vê o dia de hoje', () => {
    expect(writingDay(null, '2026-12-25', BEFORE_MIDNIGHT)).toBe('2026-12-25')
  })

  it('quem escreve na Missa do Galo continua na mesma página depois da meia-noite', () => {
    expect(writingDay({ dia: '2026-12-24', em: BEFORE_MIDNIGHT }, '2026-12-25', BEFORE_MIDNIGHT + HOUR)).toBe('2026-12-24')
  })

  it('na manhã seguinte, a página é a do dia novo', () => {
    expect(writingDay({ dia: '2026-12-24', em: BEFORE_MIDNIGHT }, '2026-12-25', BEFORE_MIDNIGHT + 8 * HOUR)).toBe('2026-12-25')
  })
})
