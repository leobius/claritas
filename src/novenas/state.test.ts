import { describe, expect, it } from 'vitest'
import { novenaState, openedDays, rowLabel, stateLine } from './state'

const started = { prayerId: 'novena-x', startDate: '2026-12-01' }

describe('andamento da novena', () => {
  it('não cobra o dia que passou: retoma no dia de hoje', () => {
    const state = novenaState(started, '2026-12-04')
    expect(state).toEqual({ tipo: 'hoje', dia: 4, rezada: false })
    expect(openedDays(state, 9)).toBe(3)
    expect(stateLine(state, 9)).toBe('Hoje é o 4º dia')
  })

  it('depois de rezar, a de hoje abre e a de amanhã é anunciada', () => {
    const state = novenaState({ ...started, prayedOn: '2026-12-04' }, '2026-12-04')
    expect(openedDays(state, 9)).toBe(4)
    expect(stateLine(state, 9)).toBe('4º dia rezado. Amanhã, o 5º.')
    expect(rowLabel(state, 9)).toBe('Sua novena · 4º dia rezado')
  })

  it('no último dia não promete amanhã', () => {
    const state = novenaState({ ...started, prayedOn: '2026-12-09' }, '2026-12-09')
    expect(stateLine(state, 9)).toBe('Você rezou o último dia. Deus seja louvado.')
  })

  it('a trezena vai até o décimo terceiro dia', () => {
    const trezena = { prayerId: 'trezena-santo-antonio', startDate: '2026-12-01' }
    expect(novenaState(trezena, '2026-12-13')).toMatchObject({ tipo: 'hoje', dia: 13 })
    expect(novenaState(trezena, '2026-12-14').tipo).toBe('concluida')
    expect(novenaState(started, '2026-12-10').tipo).toBe('concluida')
  })

  it('marcada para depois, diz quando começa', () => {
    const state = novenaState({ ...started, startDate: '2027-09-22' }, '2026-12-26')
    expect(stateLine(state, 9)).toBe('Começa em 22 de setembro de 2027')
    expect(openedDays(state, 9)).toBe(0)
  })
})
