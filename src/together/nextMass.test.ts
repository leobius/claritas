import { describe, expect, it } from 'vitest'
import { nextMass } from './nextMass'

const SUNDAY_AND_THURSDAY = [{ dia: 0, hora: '10:00' }, { dia: 4, hora: '19:30' }]

describe('a próxima Missa para convidar', () => {
  it('sem horário escolhido, não há convite', () => {
    expect(nextMass([], new Date(2026, 11, 23, 12))).toBeUndefined()
  })

  it('pega a mais próxima, contando a de hoje se ainda não começou', () => {
    expect(nextMass(SUNDAY_AND_THURSDAY, new Date(2026, 11, 23, 12))).toEqual({ dia: '2026-12-24', hora: '19:30' })
    expect(nextMass(SUNDAY_AND_THURSDAY, new Date(2026, 11, 24, 19, 0))).toEqual({ dia: '2026-12-24', hora: '19:30' })
    expect(nextMass(SUNDAY_AND_THURSDAY, new Date(2026, 11, 24, 19, 45))).toEqual({ dia: '2026-12-27', hora: '10:00' })
  })

  it('com uma Missa só, já passada hoje, vai para a semana que vem', () => {
    expect(nextMass([{ dia: 0, hora: '10:00' }], new Date(2026, 11, 27, 11))).toEqual({ dia: '2027-01-03', hora: '10:00' })
  })
})
