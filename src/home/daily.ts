import type { Prayer } from '../prayers/types'

export function prayerOfDay(prayers: readonly Prayer[], dayOfYear: number): Prayer | undefined {
  const pool = prayers.filter((prayer) => prayer.categoria !== 'salmos' && prayer.categoria !== 'novenas')
  if (pool.length === 0) return undefined
  return pool[((dayOfYear % pool.length) + pool.length) % pool.length]
}

export function dayOfYear(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 1)
  return Math.floor((date.getTime() - start) / 86_400_000)
}

export function teaser(text: string, maxLength = 220): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLength) return clean
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? []
  const fitted = sentences.reduce((acc, s) => ((acc + s).length <= maxLength ? acc + s : acc), '')
  if (fitted.length > 0 && sentences[0] && fitted.startsWith(sentences[0])) return fitted.trim()
  const cut = clean.slice(0, maxLength)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}
