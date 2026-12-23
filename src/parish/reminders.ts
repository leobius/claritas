import { WEEKDAY_NAMES } from '../liturgy/titles'
import { MASS_TIMES_MAX, type MassTime, type Parish } from '../storage/parish'

export interface Reminder {
  readonly id: number
  readonly titulo: string
  readonly texto: string
  readonly dia: number
  readonly hora: number
  readonly minuto: number
}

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
  const id = REMINDER_IDS[index]
  const sameDay = hour - HOURS_BEFORE
  if (sameDay >= EARLIEST_CALL) {
    return { id, titulo: `Hoje tem Missa, às ${hourLabel(hora)}`, texto: `${nome}. Deus espera por você.`, dia, hora: sameDay, minuto: minute }
  }
  return { id, titulo: `Amanhã tem Missa, às ${hourLabel(hora)}`, texto: `${nome}. Durma bem, Deus espera por você.`, dia: (dia + WEEK - 1) % WEEK, hora: EVENING_BEFORE, minuto: 0 }
}

export function remindersFor(parish: Parish): readonly Reminder[] {
  return parish.lembrar ? parish.missas.map((time, index) => reminderOf(parish.nome, time, index)) : []
}
