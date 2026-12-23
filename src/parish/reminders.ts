import { WEEKDAY_NAMES } from '../liturgy/titles'
import type { Reminder } from '../notifications/types'
import { MASS_TIMES_MAX, type MassTime, type Parish } from '../storage/parish'

const FIRST_ID = 7001
const HOURS_BEFORE = 2
const EARLIEST_CALL = 7
const EVENING_BEFORE = 20
const WEEK = 7

export const REMINDER_IDS: readonly number[] = Array.from({ length: MASS_TIMES_MAX }, (_, index) => FIRST_ID + index)

export function hourLabel(hora: string): string {
  const [hour, minute] = hora.split(':')
  return `${Number(hour)}h${minute === '00' ? '' : minute}`
}

export function massLabel({ dia, hora }: MassTime): string {
  return `${WEEKDAY_NAMES[dia]}, às ${hourLabel(hora)}`
}

export function massesOn(parish: Parish, dia: number): readonly MassTime[] {
  return parish.missas.filter((time) => time.dia === dia)
}

function reminderOf(nome: string, { dia, hora }: MassTime, index: number): Reminder {
  const [hour, minute] = hora.split(':').map(Number)
  const base = { id: REMINDER_IDS[index], canal: 'missa', abre: 'missa' } as const
  const sameDay = hour - HOURS_BEFORE
  if (sameDay >= EARLIEST_CALL) {
    return { ...base, titulo: `Hoje tem Missa, às ${hourLabel(hora)}`, texto: `${nome}. Deus espera por você.`, dia, hora: sameDay, minuto: minute }
  }
  return { ...base, titulo: `Amanhã tem Missa, às ${hourLabel(hora)}`, texto: `${nome}. Durma bem, Deus espera por você.`, dia: (dia + WEEK - 1) % WEEK, hora: EVENING_BEFORE, minuto: 0 }
}

export function remindersFor(parish: Pick<Parish, 'nome' | 'missas' | 'lembrar'>): readonly Reminder[] {
  return parish.lembrar ? parish.missas.map((time, index) => reminderOf(parish.nome, time, index)) : []
}
