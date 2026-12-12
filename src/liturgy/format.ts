export const MONTH_SHORT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'] as const

export const WEEKDAY_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] as const

export function shortCelebrationName(name: string): string {
  return name.split(',')[0]
}

const CALENDAR_ABBREVIATIONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\s*\([^)]*\)/g, ''],
  [/Bem-aventurada Virgem Maria/g, 'Virgem Maria'],
  [/Domingo da Páscoa da Ressurreição do Senhor/g, 'Domingo de Páscoa'],
  [/ do Coração Agonizante de Jesus/g, ''],
  [/Nossa Senhora/g, 'N. Sra.'],
  [/\s+e companheiros\b/g, ' e comp.'],
  [/\b(Santos|Santas)\s/g, 'Ss. '],
  [/(^|\s)(São|Santo|Santa)\s/g, '$1S. '],
]

export function calendarLabel(name: string): string {
  return CALENDAR_ABBREVIATIONS.reduce((label, [pattern, replacement]) => label.replace(pattern, replacement), shortCelebrationName(name)).trim()
}
