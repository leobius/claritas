import { daysBetween, utc } from '../liturgy/dates'
import type { LiturgicalDay } from '../liturgy/types'
import type { Chant, ChantTheme } from './types'

export function themesFor(day: LiturgicalDay): readonly ChantTheme[] {
  const c = day.celebration
  const name = c?.name ?? ''
  const themes: ChantTheme[] = []
  if (/Pentecostes|Espírito Santo/.test(name)) themes.push('espirito-santo')
  if (/Corpo e Sangue|Corpus Christi|Ceia do Senhor/.test(name)) themes.push('eucaristia')
  if (c?.kind === 'finados') themes.push('defuntos')
  if (c?.kind === 'maria') themes.push('maria')
  if (c?.rank === 'solenidade' && themes.length === 0) themes.push('festa')
  themes.push(day.season)
  if (day.date.getUTCDay() === 6 && !c) themes.push('maria')
  themes.push('sempre')
  return themes
}

export function chantOfDay(day: LiturgicalDay, catalog: readonly Chant[]): Chant | undefined {
  const index = daysBetween(utc(2000, 1, 1), day.date)
  for (const theme of themesFor(day)) {
    const options = catalog.filter((chant) => chant.temas.includes(theme))
    if (options.length > 0) return options[index % options.length]
  }
  return catalog[index % Math.max(1, catalog.length)]
}
