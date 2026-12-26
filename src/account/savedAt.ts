import { addDays, fromIsoKey, isoKey, todayKey } from '../liturgy/dates'

const HOUR = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })
const DAY = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' })

export function savedAtLabel(iso: string, now: Date = new Date()): string {
  const moment = new Date(iso)
  if (Number.isNaN(moment.getTime())) return ''
  const today = todayKey(now)
  const day = todayKey(moment)
  if (day === today) return `hoje, às ${HOUR.format(moment)}`
  if (day === isoKey(addDays(fromIsoKey(today), -1))) return `ontem, às ${HOUR.format(moment)}`
  return `em ${DAY.format(moment)}`
}
