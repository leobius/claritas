import { anchorsFor } from './anchors'
import { daysBetween, weekday } from './dates'
import type { Season } from './types'

export const WEEKDAY_NAMES = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
] as const

export const MONTH_NAMES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const

export const SEASON_PHRASE: Readonly<Record<Season, string>> = {
  advento: 'do Advento',
  natal: 'do Tempo do Natal',
  comum: 'do Tempo Comum',
  quaresma: 'da Quaresma',
  triduo: 'do Tríduo Pascal',
  pascoa: 'da Páscoa',
}

interface SundayMarks {
  readonly gaudete: boolean
  readonly laetare: boolean
}

function sundayTitle(season: Season, week: number, marks: SundayMarks): string {
  if (season === 'natal') return 'Domingo do Tempo do Natal'
  const base = `${week}º Domingo ${SEASON_PHRASE[season]}`
  if (marks.gaudete) return `${base} (Gaudete)`
  if (marks.laetare) return `${base} (Laetare)`
  return base
}

function natalTitle(date: Date, name: string): string {
  if (date.getUTCMonth() === 11) return `${date.getUTCDate() - 24}º dia da Oitava do Natal`
  return `${name} do Tempo do Natal`
}

export function dayTitle(date: Date, season: Season, week: number, marks: SundayMarks): string {
  const name = WEEKDAY_NAMES[weekday(date)]
  if (weekday(date) === 0) return sundayTitle(season, week, marks)
  if (season === 'natal') return natalTitle(date, name)
  const fromEaster = daysBetween(anchorsFor(date.getUTCFullYear()).easter, date)
  if (season === 'quaresma' && week === 0) return `${name} depois das Cinzas`
  if (season === 'quaresma' && week === 6) return `${name} da Semana Santa`
  if (season === 'pascoa' && fromEaster < 7) return `${name} da Oitava da Páscoa`
  return `${name} da ${week}ª Semana ${SEASON_PHRASE[season]}`
}
