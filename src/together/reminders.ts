import { hourLabel } from '../parish/reminders'
import type { Reminder } from '../notifications/types'
import { fromIsoKey, weekday } from '../liturgy/dates'
import { APPOINTMENTS_MAX, type Appointment, type NewAppointment } from '../storage/appointments'
import type { Parish } from '../storage/parish'

const FIRST_ID = 7301
const ROSARY_MINUTES_BEFORE = 15
const MASS_HOURS_BEFORE = 2
const EARLIEST_CALL = 7
const EVENING_BEFORE = 20

export const APPOINTMENT_IDS: readonly number[] = Array.from({ length: APPOINTMENTS_MAX }, (_, index) => FIRST_ID + index)

interface Call {
  readonly at: Date
  readonly titulo: string
  readonly texto: string
}

function rosaryCall({ hora, com }: NewAppointment, [year, month, day, hour, minute]: readonly number[]): Call {
  return {
    at: new Date(year, month - 1, day, hour, minute - ROSARY_MINUTES_BEFORE),
    titulo: `Terço às ${hourLabel(hora)}`,
    texto: com ? `${com} também vai rezar. Cada um onde estiver, juntos em oração.` : 'Vocês combinaram de rezar na mesma hora, cada um onde estiver.',
  }
}

function massCall({ hora, com, lugar }: NewAppointment, [year, month, day, hour, minute]: readonly number[]): Call {
  const isLateEnough = hour - MASS_HOURS_BEFORE >= EARLIEST_CALL
  const company = com ? `Você combinou de ir com ${com}.` : 'Deus espera por você.'
  return {
    at: isLateEnough ? new Date(year, month - 1, day, hour - MASS_HOURS_BEFORE, minute) : new Date(year, month - 1, day - 1, EVENING_BEFORE),
    titulo: `${isLateEnough ? 'Hoje' : 'Amanhã'} tem Missa, às ${hourLabel(hora)}`,
    texto: [lugar && `${lugar}.`, company].filter(Boolean).join(' '),
  }
}

function callFor(item: NewAppointment): Call {
  const when = [...item.dia.split('-'), ...item.hora.split(':')].map(Number)
  return item.tipo === 'terco' ? rosaryCall(item, when) : massCall(item, when)
}

type MassAlarm = Pick<Parish, 'missas' | 'lembrar'>

const NO_ALARM: MassAlarm = { missas: [], lembrar: false }

function isAlreadyCalled({ tipo, dia, hora }: Appointment, { missas, lembrar }: MassAlarm): boolean {
  return lembrar && tipo === 'missa' && missas.some((mass) => mass.hora === hora && mass.dia === weekday(fromIsoKey(dia)))
}

export function reminderPromise(item: NewAppointment, now: Date = new Date()): string {
  if (callFor(item).at <= now) return ''
  return item.tipo === 'terco' ? 'O aviso chega uns quinze minutos antes.' : 'O aviso chega umas duas horas antes ou, se for cedo, na noite anterior.'
}

export function appointmentReminders(items: readonly Appointment[], now: Date = new Date(), alarm: MassAlarm = NO_ALARM): readonly Reminder[] {
  return items.flatMap((item, index): readonly Reminder[] => {
    const { at, titulo, texto } = callFor(item)
    if (at <= now || isAlreadyCalled(item, alarm)) return []
    return [
      {
        id: APPOINTMENT_IDS[index],
        canal: 'junto',
        titulo,
        texto,
        hora: at.getHours(),
        minuto: at.getMinutes(),
        data: { ano: at.getFullYear(), mes: at.getMonth() + 1, dia: at.getDate() },
        abre: 'junto',
      },
    ]
  })
}
