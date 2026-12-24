import { describe, expect, it } from 'vitest'
import type { Appointment } from '../storage/appointments'
import { appointmentReminders, APPOINTMENT_IDS, reminderPromise } from './reminders'
import { hasPassed } from './when'

const NOW = new Date(2027, 0, 8, 12, 0)
const ROSARY: Appointment = { id: 1, tipo: 'terco', dia: '2027-01-08', hora: '21:30', com: 'Ana', lugar: '' }
const MASS: Appointment = { id: 2, tipo: 'missa', dia: '2027-01-10', hora: '07:30', com: '', lugar: 'Paróquia São José' }

describe('lembretes do que foi combinado', () => {
  it('avisa do terço quinze minutos antes, com o nome de quem vai rezar junto', () => {
    const [reminder] = appointmentReminders([ROSARY], NOW)
    expect(reminder).toMatchObject({ canal: 'junto', hora: 21, minuto: 15, data: { ano: 2027, mes: 1, dia: 8 }, abre: 'junto' })
    expect(reminder.texto).toContain('Ana')
  })

  it('avisa da Missa cedo na noite anterior', () => {
    const [reminder] = appointmentReminders([MASS], NOW)
    expect(reminder).toMatchObject({ hora: 20, minuto: 0, data: { ano: 2027, mes: 1, dia: 9 } })
    expect(reminder.titulo).toBe('Amanhã tem Missa, às 7h30')
    expect(reminder.texto).toContain('Paróquia São José')
  })

  it('avisa da Missa da tarde duas horas antes', () => {
    const [reminder] = appointmentReminders([{ ...MASS, hora: '19:00', com: 'Zé' }], NOW)
    expect(reminder).toMatchObject({ hora: 17, minuto: 0, data: { dia: 10 } })
    expect(reminder.texto).toContain('Zé')
  })

  it('atravessa a meia-noite sem errar o dia', () => {
    const [reminder] = appointmentReminders([{ ...ROSARY, dia: '2027-02-01', hora: '00:05' }], NOW)
    expect(reminder).toMatchObject({ hora: 23, minuto: 50, data: { ano: 2027, mes: 1, dia: 31 } })
  })

  it('não marca o que já passou e não repete código', () => {
    expect(appointmentReminders([ROSARY], new Date(2027, 0, 8, 21, 20))).toEqual([])
    const all = appointmentReminders([ROSARY, MASS], NOW)
    expect(new Set(all.map(({ id }) => id)).size).toBe(2)
    expect(all.every(({ id }) => APPOINTMENT_IDS.includes(id))).toBe(true)
  })

  it('não repete o aviso da Missa que a paróquia já lembra', () => {
    const mass: Appointment = { id: 1, tipo: 'missa', dia: '2027-01-10', hora: '10:00', com: '', lugar: '' }
    const now = new Date(2027, 0, 8, 9, 0)
    const missas = [{ dia: 0, hora: '10:00' }]
    expect(appointmentReminders([mass], now, { missas, lembrar: true })).toEqual([])
    expect(appointmentReminders([mass], now, { missas, lembrar: false })).toHaveLength(1)
    expect(appointmentReminders([{ ...mass, hora: '19:00' }], now, { missas, lembrar: true })).toHaveLength(1)
  })

  it('só promete aviso quando ele ainda vai chegar', () => {
    const rosary = { tipo: 'terco', dia: '2027-01-08', hora: '20:00', com: '', lugar: '' } as const
    expect(reminderPromise(rosary, new Date(2027, 0, 8, 19, 0))).toContain('quinze minutos')
    expect(reminderPromise(rosary, new Date(2027, 0, 8, 19, 50))).toBe('')
    expect(hasPassed('2027-01-08', '20:00', new Date(2027, 0, 8, 20, 0))).toBe(true)
    expect(hasPassed('2027-01-08', '20:00', new Date(2027, 0, 8, 19, 59))).toBe(false)
  })
})
