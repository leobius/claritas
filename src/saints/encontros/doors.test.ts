import { describe, expect, it } from 'vitest'
import { copyProblems } from '../../text/copyCheck'
import { saintById } from '..'
import { FIRST_SITUATIONS, FIRST_TRAITS, SITUATION_DOORS, TRAIT_DOORS } from './doors'
import { SITUATION_IDS, TRAIT_IDS } from './types'

const HEAVY = ['sozinho', 'me-machucaram', 'cabeca-nao-para']

describe('portas para os santos', () => {
  it('há uma porta para cada situação e para cada jeito', () => {
    expect([...SITUATION_DOORS.map((door) => door.id)].sort()).toEqual([...SITUATION_IDS].sort())
    expect([...TRAIT_DOORS.map((door) => door.id)].sort()).toEqual([...TRAIT_IDS].sort())
  })

  it('as portas à vista existem, e nenhuma delas é das mais pesadas', () => {
    expect(FIRST_SITUATIONS).toHaveLength(4)
    expect(FIRST_TRAITS).toHaveLength(4)
    for (const id of FIRST_SITUATIONS) expect(HEAVY).not.toContain(id)
  })

  it('as portas pesadas começam pela ajuda humana', () => {
    for (const id of HEAVY) expect(SITUATION_DOORS.find((door) => door.id === id)?.ajuda.length, id).toBeGreaterThan(0)
  })

  it('os primeiros santos de cada porta existem', () => {
    for (const door of [...SITUATION_DOORS, ...TRAIT_DOORS]) {
      expect(new Set(door.primeiros).size, door.id).toBe(door.primeiros.length)
      for (const id of door.primeiros) expect(saintById(id), `${door.id}: ${id}`).toBeDefined()
    }
  })

  it('textos no padrão da casa', () => {
    const problems = [...SITUATION_DOORS, ...TRAIT_DOORS].flatMap((door) => [
      ...copyProblems(door.frase, { min: 6, max: 44 }),
      ...copyProblems(door.abertura, { min: 20, max: 170 }),
      ...copyProblems(door.fim, { min: 10, max: 190 }),
      ...copyProblems(door.comecar, { min: 8, max: 130 }),
    ])
    expect(problems).toEqual([])
  })
})
