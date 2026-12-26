import { addDays } from '../liturgy/dates'
import { shortDate } from '../liturgy/labels'
import type { NextSeason } from './season'
import type { Novena, NovenaFeast } from './types'

const SOON_DAYS = 45

const BEFORE: Readonly<Record<NovenaFeast, string>> = {
  pentecostes: 'Nos nove dias antes de Pentecostes',
  misericordia: 'A partir da Sexta-feira Santa',
  'sagrado-coracao': 'Nos nove dias antes do Sagrado Coração',
}

export function seasonSpan({ epoca, dias }: Novena, { inicio }: NextSeason): string {
  if (epoca.tipo === 'movel') return BEFORE[epoca.festa]
  const [from, to] = [shortDate(inicio), shortDate(addDays(inicio, dias - 1))]
  const [fromDay, ...fromMonth] = from.split(' de ')
  return `De ${to.endsWith(fromMonth.join(' de ')) ? fromDay : from} a ${to}`
}

export function isSoon({ faltam }: NextSeason): boolean {
  return faltam > 0 && faltam <= SOON_DAYS
}

export function seasonLabel(season: NextSeason): string {
  if (season.dia === 1) return 'Começa hoje'
  if (season.dia) return 'É o tempo dela'
  return season.faltam === 1 ? 'Começa amanhã' : `Em ${shortDate(season.inicio)}`
}
