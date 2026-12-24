import { liturgicalDay } from '../liturgy/calendar'
import { addDays, daysBetween, fromIsoKey, utc, weekday } from '../liturgy/dates'
import type { Season } from '../liturgy/types'
import type { Page } from '../navigation/routes'
import type { Reminder } from '../notifications/types'
import { mysteriesForWeekday } from '../prayers'
import { MOMENT_IDS, type MomentId, type Routine } from '../storage/routine'
import { textsFor } from './texts'

const FIRST_ID = 7101
const EPOCH = utc(1970, 1, 1)

export const DAYS_AHEAD = 30

export const ROUTINE_IDS: readonly number[] = Array.from({ length: MOMENT_IDS.length * DAYS_AHEAD }, (_, index) => FIRST_ID + index)

function titleOf(moment: MomentId, season: Season): string {
  if (moment === 'manha') return 'Oração da manhã'
  if (moment === 'terco') return 'O terço de hoje'
  if (moment === 'noite') return 'Antes de dormir'
  return season === 'pascoa' ? 'É hora do Regina Caeli' : 'É hora do Angelus'
}

function textOf(moment: MomentId, season: Season, date: Date): string {
  const texts = textsFor(moment, season)
  const text = texts[daysBetween(EPOCH, date) % texts.length]
  const mysteries = moment === 'terco' ? mysteriesForWeekday(weekday(date)) : undefined
  return mysteries ? `${mysteries.nome}. ${text}` : text
}

function reminderOn(routine: Routine, moment: MomentId, today: Date, ahead: number): readonly Reminder[] {
  const { ligado, hora, dias } = routine.momentos[moment]
  const date = addDays(today, ahead)
  if (!ligado || !dias.includes(weekday(date))) return []
  const { season } = liturgicalDay(date)
  const [hour, minute] = hora.split(':').map(Number)
  return [
    {
      id: ROUTINE_IDS[MOMENT_IDS.indexOf(moment) * DAYS_AHEAD + ahead],
      canal: 'rotina',
      titulo: titleOf(moment, season),
      texto: textOf(moment, season, date),
      hora: hour,
      minuto: minute,
      data: { ano: date.getUTCFullYear(), mes: date.getUTCMonth() + 1, dia: date.getUTCDate() },
      abre: moment,
    },
  ]
}

function isAhead({ data, hora, minuto }: Reminder, now: Date): boolean {
  return data === undefined || new Date(data.ano, data.mes - 1, data.dia, hora, minuto) > now
}

export function routineReminders(routine: Routine, todayKey: string, now: Date = new Date()): readonly Reminder[] {
  const today = fromIsoKey(todayKey)
  const days = Array.from({ length: DAYS_AHEAD }, (_, ahead) => ahead)
  return MOMENT_IDS.flatMap((moment) => days.flatMap((ahead) => reminderOn(routine, moment, today, ahead))).filter((reminder) => isAhead(reminder, now))
}

export function momentPage(moment: MomentId, season: Season): Page {
  if (moment === 'terco') return { kind: 'rezar-terco' }
  if (moment === 'angelus') return { kind: 'oracao', id: season === 'pascoa' ? 'regina-caeli' : 'angelus' }
  return { kind: 'guiada', id: moment }
}

export function reminderPage(target: unknown, season: Season): Page | undefined {
  if (target === 'missa') return { kind: 'paroquia' }
  if (target === 'junto') return { kind: 'junto' }
  if (target === 'dezena') return { kind: 'rezar-dezena' }
  const moment = MOMENT_IDS.find((id) => id === target)
  return moment && momentPage(moment, season)
}
