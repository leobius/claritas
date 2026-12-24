import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { markPrayed, setDecadeHour, startGroup } from '../storage/livingRosary'
import { DECADE_IDS, decadeReminders } from './reminders'

const TODAY = '2027-01-08'
const MORNING = new Date(2027, 0, 8, 9, 0)
const GROUP = setDecadeHour(startGroup('Crisma', 3), '18:30')

describe('lembrete da minha dezena', () => {
  it('sem grupo ou sem hora, não avisa', () => {
    expect(decadeReminders(null, TODAY, MORNING)).toEqual([])
    expect(decadeReminders(startGroup('Crisma', 3), TODAY, MORNING)).toEqual([])
  })

  it('avisa todo dia na hora escolhida, por trinta dias, com o mistério da pessoa', () => {
    const reminders = decadeReminders(GROUP, TODAY, MORNING)
    expect(reminders).toHaveLength(DECADE_IDS.length)
    expect(reminders[0]).toMatchObject({ canal: 'rotina', abre: 'dezena', hora: 18, minuto: 30, data: { ano: 2027, mes: 1, dia: 8 } })
    expect(reminders[0].texto).toContain('O Nascimento de Jesus em Belém')
    expect(new Set(reminders.map(({ id }) => id)).size).toBe(reminders.length)
    expect(copyProblems(reminders[0].texto, { max: 140 })).toEqual([])
  })

  it('quem já rezou hoje não recebe o aviso de hoje', () => {
    expect(decadeReminders(markPrayed(GROUP, TODAY), TODAY, MORNING)[0].data?.dia).toBe(9)
  })

  it('não marca o que já passou', () => {
    expect(decadeReminders(GROUP, TODAY, new Date(2027, 0, 8, 20, 0))[0].data?.dia).toBe(9)
  })
})
