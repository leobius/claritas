import { MIN_AGE } from '../../../src/cloud/contract'

const ISO_DAY = /^(19|20)\d{2}-\d{2}-\d{2}$/
const SAO_PAULO = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' })

export function dayIn(now: Date): string {
  return SAO_PAULO.format(now)
}

export function isOldEnough(birth: unknown, now: Date): boolean {
  if (typeof birth !== 'string' || !isRealDay(birth)) return false
  const birthday = `${Number(birth.slice(0, 4)) + MIN_AGE}${birth.slice(4)}`
  return birthday <= dayIn(now)
}

function isRealDay(day: string): boolean {
  if (!ISO_DAY.test(day)) return false
  const date = new Date(`${day}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day)
}
