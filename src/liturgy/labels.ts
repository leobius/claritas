import { isGaudete, isLaetare } from './season'
import { dayTitle, MONTH_NAMES, SEASON_PHRASE, WEEKDAY_NAMES } from './titles'
import type { Celebration, LiturgicalColor, LiturgicalDay, Rank, Season } from './types'

export const COLOR_LABEL: Readonly<Record<LiturgicalColor, string>> = {
  verde: 'Verde',
  roxo: 'Roxo',
  rosa: 'Rosa',
  branco: 'Branco',
  vermelho: 'Vermelho',
  preto: 'Preto',
}

export const COLOR_NAME: Readonly<Record<LiturgicalColor, string>> = {
  verde: 'verde',
  roxo: 'roxa',
  rosa: 'rosa',
  branco: 'branca',
  vermelho: 'vermelha',
  preto: 'preta',
}

export function seasonalTitle(day: LiturgicalDay): string {
  return dayTitle(day.date, day.season, day.week, { gaudete: isGaudete(day.date), laetare: isLaetare(day.date) })
}

export const SEASON_LABEL: Readonly<Record<Season, string>> = {
  advento: 'Advento',
  natal: 'Tempo do Natal',
  comum: 'Tempo Comum',
  quaresma: 'Quaresma',
  triduo: 'Tríduo Pascal',
  pascoa: 'Tempo Pascal',
}

const RANK_LABEL: Readonly<Record<Rank, string>> = {
  solenidade: 'Solenidade',
  festa: 'Festa',
  memoria: 'Memória',
  'memoria-facultativa': 'Memória facultativa',
  devocao: 'Martirológio e devoção',
}

const OWN_DAY_LABEL: Readonly<Record<string, string>> = {
  'quarta-feira-de-cinzas': 'Início da Quaresma',
  'domingo-de-ramos': 'Início da Semana Santa',
  'quinta-feira-santa': 'Semana Santa',
  'sexta-feira-santa': 'Tríduo Pascal',
  'sabado-santo': 'Tríduo Pascal',
}

export function ownDayLabel(celebration: Celebration): string | undefined {
  return OWN_DAY_LABEL[celebration.id]
}

export function rankLabel(celebration: Celebration): string {
  return ownDayLabel(celebration) ?? RANK_LABEL[celebration.rank]
}

export function longDate(date: Date): string {
  return `${WEEKDAY_NAMES[date.getUTCDay()]}, ${date.getUTCDate()} de ${MONTH_NAMES[date.getUTCMonth()]}`
}

export function shortDate(date: Date): string {
  return `${date.getUTCDate()} de ${MONTH_NAMES[date.getUTCMonth()]}`
}

export function weekLabel(week: number): string | undefined {
  if (week <= 0) return undefined
  return `${week}ª semana`
}

export function daysAwayLabel(days: number): string {
  if (days === 0) return 'Hoje'
  if (days === 1) return 'Amanhã'
  return `Em ${days} dias`
}

export function weekLine(season: Season, week: number): string {
  if (week <= 0) return SEASON_LABEL[season]
  return `${week}ª Semana ${SEASON_PHRASE[season]}`
}

export function dateAhead(date: Date, todayKey: string): string {
  const year = String(date.getUTCFullYear())
  return todayKey.startsWith(year) ? shortDate(date) : `${shortDate(date)} de ${year}`
}
