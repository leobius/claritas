import { MIN_AGE } from './contract'

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/
const OLDEST = 120

function isRealDay(day: string): boolean {
  if (!DAY.test(day)) return false
  const date = new Date(`${day}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day)
}

export function ageOn(birth: string, today: string): number | null {
  if (!isRealDay(birth) || birth > today) return null
  const hadBirthday = today.slice(5) >= birth.slice(5)
  const age = Number(today.slice(0, 4)) - Number(birth.slice(0, 4)) - (hadBirthday ? 0 : 1)
  return age > OLDEST ? null : age
}

export function isOldEnough(birth: string, today: string): boolean {
  const age = ageOn(birth, today)
  return age !== null && age >= MIN_AGE
}
