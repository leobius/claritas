import { MONTH_NAMES } from '../liturgy/titles'

export const MOVABLE_GROUP = 12

const FOLD = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const MONTHS = MONTH_NAMES.map(FOLD)

export function monthOfFeast(text: string): number {
  const folded = FOLD(text)
  const index = MONTHS.findIndex((month) => new RegExp(`\\b${month}\\b`).test(folded))
  return index < 0 ? MOVABLE_GROUP : index
}

export function dayOfFeast(text: string): number {
  const match = text.match(/(\d{1,2})/)
  return match ? Number(match[1]) : 0
}

export function groupLabel(month: number): string {
  if (month === MOVABLE_GROUP) return 'Festas móveis'
  const name = MONTH_NAMES[month]
  return name.charAt(0).toUpperCase() + name.slice(1)
}

export function groupByFeastMonth<T>(items: readonly T[], feastOf: (item: T) => string): readonly (readonly [number, readonly T[]])[] {
  const sorted = items.toSorted((a, b) => {
    const ma = monthOfFeast(feastOf(a))
    const mb = monthOfFeast(feastOf(b))
    return ma - mb || dayOfFeast(feastOf(a)) - dayOfFeast(feastOf(b))
  })
  const months = sorted.map((item) => monthOfFeast(feastOf(item))).filter((m, i, all) => all.indexOf(m) === i)
  return months.map((month) => [month, sorted.filter((item) => monthOfFeast(feastOf(item)) === month)] as const)
}
