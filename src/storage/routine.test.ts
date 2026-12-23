import { describe, expect, it } from 'vitest'
import { DEFAULT_ROUTINE, loadRoutine, mergeRoutine, MOMENT_IDS, parseRoutine, persistRoutine, setMomentHour, switchMoment, toggleMomentDay } from './routine'
import { memoryStore } from './store'

describe('meu dia com Deus', () => {
  it('começa com tudo desligado', () => {
    expect(MOMENT_IDS.filter((id) => DEFAULT_ROUTINE.momentos[id].ligado)).toEqual([])
    expect(loadRoutine(memoryStore())).toEqual(DEFAULT_ROUTINE)
  })

  it('guarda e lê de volta', () => {
    const store = memoryStore()
    const routine = setMomentHour(switchMoment(DEFAULT_ROUTINE, 'noite', true), 'noite', '22:40')
    persistRoutine(routine, store)
    expect(loadRoutine(store)).toEqual(routine)
  })

  it('recusa hora e dias estragados, sem perder o resto', () => {
    const parsed = parseRoutine({ momentos: { noite: { ligado: true, hora: '29:00', dias: [9, 'x'] }, manha: 3 } })
    expect(parsed.momentos.noite).toEqual({ ligado: true, hora: '22:00', dias: [0, 1, 2, 3, 4, 5, 6] })
    expect(parsed.momentos.manha).toEqual(DEFAULT_ROUTINE.momentos.manha)
    expect(setMomentHour(parsed, 'noite', '')).toBe(parsed)
  })

  it('tirar o último dia desliga o momento', () => {
    const onlySunday = parseRoutine({ momentos: { terco: { ligado: true, hora: '07:15', dias: [0] } } })
    expect(toggleMomentDay(onlySunday, 'terco', 3).momentos.terco.dias).toEqual([0, 3])
    expect(toggleMomentDay(onlySunday, 'terco', 0).momentos.terco).toEqual({ ligado: false, hora: '07:15', dias: [0, 1, 2, 3, 4, 5, 6] })
  })

  it('a cópia traz os horários, mas os lembretes voltam desligados', () => {
    const incoming = setMomentHour(switchMoment(DEFAULT_ROUTINE, 'manha', true), 'manha', '06:10')
    expect(mergeRoutine(DEFAULT_ROUTINE, incoming).momentos.manha).toMatchObject({ ligado: false, hora: '06:10' })
    const mine = switchMoment(DEFAULT_ROUTINE, 'noite', true)
    expect(mergeRoutine(mine, incoming)).toBe(mine)
  })
})
