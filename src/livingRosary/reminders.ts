import { addDays, fromIsoKey } from '../liturgy/dates'
import type { Reminder } from '../notifications/types'
import { isPrayedOn, type LivingRosary } from '../storage/livingRosary'
import { placeAt } from './places'

const FIRST_ID = 7401
const DAYS_AHEAD = 30

export const DECADE_IDS: readonly number[] = Array.from({ length: DAYS_AHEAD }, (_, index) => FIRST_ID + index)

export function decadeReminders(group: LivingRosary | null, todayKey: string, now: Date = new Date()): readonly Reminder[] {
  const place = group && placeAt(group.lugar)
  if (!group || !place || group.hora === '') return []
  const [hora, minuto] = group.hora.split(':').map(Number)
  const today = fromIsoKey(todayKey)
  return DECADE_IDS.flatMap((id, ahead): readonly Reminder[] => {
    const date = addDays(today, ahead)
    const data = { ano: date.getUTCFullYear(), mes: date.getUTCMonth() + 1, dia: date.getUTCDate() }
    const isPast = new Date(data.ano, data.mes - 1, data.dia, hora, minuto) <= now
    if (isPast || (ahead === 0 && isPrayedOn(group, todayKey))) return []
    return [{ id, canal: 'rotina', titulo: 'A sua dezena do Rosário Vivo', texto: `${place.misterio.titulo}. Dez Ave-Marias, onde você estiver.`, hora, minuto, data, abre: 'dezena' }]
  })
}
