import { describe, expect, it } from 'vitest'
import { DEFAULT_ROUTINE, MOMENT_IDS, setMomentHour, switchMoment, toggleMomentDay, type MomentId, type Routine } from '../storage/routine'
import { copyProblems } from '../text/copyCheck'
import { DAYS_AHEAD, momentPage, reminderPage, ROUTINE_IDS, routineReminders } from './reminders'
import { COMMON_TEXTS, SEASON_TEXTS } from './texts'

const TODAY = '2026-12-23'
const MORNING = new Date(2026, 11, 23, 5, 0)
const AFTERNOON = new Date(2026, 11, 23, 15, 0)

function withOn(...moments: readonly MomentId[]): Routine {
  return moments.reduce((routine, id) => switchMoment(routine, id, true), DEFAULT_ROUTINE)
}

describe('lembretes do meu dia com Deus', () => {
  it('desligado, não avisa nada', () => {
    expect(routineReminders(DEFAULT_ROUTINE, TODAY, MORNING)).toEqual([])
  })

  it('avisa um mês à frente, sem repetir código', () => {
    const reminders = routineReminders(withOn(...MOMENT_IDS), TODAY, MORNING)
    expect(reminders).toHaveLength(DAYS_AHEAD * MOMENT_IDS.length)
    expect(new Set(reminders.map(({ id }) => id)).size).toBe(reminders.length)
    expect(reminders.every(({ id }) => ROUTINE_IDS.includes(id))).toBe(true)
  })

  it('não marca a hora que já passou hoje', () => {
    const [first] = routineReminders(withOn('manha'), TODAY, AFTERNOON)
    expect(first).toMatchObject({ hora: 7, minuto: 0, data: { ano: 2026, mes: 12, dia: 24 } })
  })

  it('respeita os dias e o horário escolhidos', () => {
    const routine = toggleMomentDay(setMomentHour(withOn('noite'), 'noite', '21:45'), 'noite', 3)
    const reminders = routineReminders(routine, TODAY, MORNING)
    expect(reminders[0]).toMatchObject({ hora: 21, minuto: 45, data: { ano: 2026, mes: 12, dia: 24 } })
    expect(reminders.length).toBeLessThan(DAYS_AHEAD)
  })

  it('diz os mistérios do dia no terço', () => {
    expect(routineReminders(withOn('terco'), TODAY, MORNING)[0].texto).toMatch(/^Mistérios gloriosos\. /)
  })

  it('no Tempo Pascal, o Regina Caeli toma o lugar do Angelus', () => {
    const [easter] = routineReminders(withOn('angelus'), '2027-04-10', new Date(2027, 3, 10, 5))
    expect(easter.titulo).toBe('É hora do Regina Caeli')
    expect(SEASON_TEXTS.angelus.pascoa).toContain(easter.texto)
    expect(momentPage('angelus', 'pascoa')).toEqual({ kind: 'oracao', id: 'regina-caeli' })
    expect(momentPage('angelus', 'comum')).toEqual({ kind: 'oracao', id: 'angelus' })
  })

  it('o toque abre a oração certa, e ignora o que não conhece', () => {
    expect(reminderPage('noite', 'advento')).toEqual({ kind: 'guiada', id: 'noite' })
    expect(reminderPage('terco', 'advento')).toEqual({ kind: 'rezar-terco' })
    expect(reminderPage('missa', 'advento')).toEqual({ kind: 'paroquia' })
    expect(reminderPage(undefined, 'advento')).toBeUndefined()
  })

  it('escreve bem e sem cobrar', () => {
    const texts = MOMENT_IDS.flatMap((id) => [...COMMON_TEXTS[id], ...Object.values(SEASON_TEXTS[id]).flat()])
    expect(texts.flatMap((text) => copyProblems(text, { min: 15, max: 62 }))).toEqual([])
    expect(texts.filter((text) => /você não rezou|esqueceu|seguidos|perdeu/i.test(text))).toEqual([])
  })
})
