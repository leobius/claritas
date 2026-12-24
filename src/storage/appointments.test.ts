import { describe, expect, it } from 'vitest'
import { addAppointment, APPOINTMENTS_MAX, loadAppointments, parseAppointments, persistAppointments, removeAppointment, upcomingAppointments, type Appointment } from './appointments'
import { memoryStore } from './store'

const ROSARY = { tipo: 'terco', dia: '2027-01-08', hora: '21:30', com: 'Ana', lugar: '' } as const
const MASS = { tipo: 'missa', dia: '2027-01-10', hora: '19:00', com: 'Zé', lugar: 'Paróquia São José' } as const

describe('combinados de rezar junto', () => {
  it('guarda, ordena pela data e lê de volta', () => {
    const items = addAppointment(addAppointment([], MASS), ROSARY)
    const store = memoryStore()
    expect(persistAppointments(items, store)).toBe(true)
    expect(loadAppointments(store)).toEqual(items)
    expect(items.map(({ tipo }) => tipo)).toEqual(['terco', 'missa'])
  })

  it('não repete o mesmo combinado', () => {
    const once = addAppointment([], ROSARY)
    expect(addAppointment(once, ROSARY)).toEqual(once)
  })

  it('tira só o escolhido e não reaproveita o número enquanto há outros', () => {
    const items = addAppointment(addAppointment([], ROSARY), MASS)
    const [first] = items
    expect(removeAppointment(items, first.id)).toHaveLength(1)
    expect(new Set(items.map(({ id }) => id)).size).toBe(2)
  })

  it('mostra só de hoje em diante', () => {
    const items = addAppointment(addAppointment([], ROSARY), MASS)
    expect(upcomingAppointments(items, '2027-01-09').map(({ tipo }) => tipo)).toEqual(['missa'])
    expect(upcomingAppointments(items, '2027-01-08')).toHaveLength(2)
    expect(upcomingAppointments(items, '2027-01-11')).toEqual([])
  })

  it('ignora dado estragado', () => {
    expect(parseAppointments('x')).toEqual([])
    expect(parseAppointments([{ id: 1, ...ROSARY, hora: '99:00' }, { id: 1.5, ...ROSARY }, { id: 2, ...ROSARY, tipo: 'festa' }, null])).toEqual([])
  })

  it('tem limite, para caber nos lembretes, e o limite tira os que já passaram primeiro', () => {
    const days = Array.from({ length: APPOINTMENTS_MAX + 3 }, (_, index) => `2027-02-${String(index + 1).padStart(2, '0')}`)
    const items = days.reduce<readonly Appointment[]>((list, dia) => addAppointment(list, { ...ROSARY, dia }), [])
    expect(items).toHaveLength(APPOINTMENTS_MAX)
    expect(items.at(-1)?.dia).toBe(days.at(-1))
  })
})
