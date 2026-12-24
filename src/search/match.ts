import { fold } from '../text/fold'

const FILLERS = new Set(['a', 'as', 'com', 'da', 'das', 'de', 'do', 'dos', 'e', 'em', 'meu', 'minha', 'na', 'no', 'o', 'os', 'ou', 'para', 'por', 'pra', 'que', 'se', 'um', 'uma'])
const PLURAL_FROM = 4

const asWords = (text: string) => ` ${fold(text).replace(/[^a-z0-9]+/g, ' ').trim()} `

export interface Searchable {
  readonly titulo: string
  readonly detalhe: string
  readonly corpo: readonly string[]
}

export interface Prepared {
  readonly titulo: string
  readonly detalhe: string
  readonly corpo: string
}

export function prepare({ titulo, detalhe, corpo }: Searchable): Prepared {
  return { titulo: asWords(titulo), detalhe: asWords(detalhe), corpo: asWords(corpo.join(' ')) }
}

export function termsOf(query: string): readonly string[] {
  return asWords(query)
    .trim()
    .split(' ')
    .filter((term) => term !== '' && !FILLERS.has(term))
    .map((term) => (term.length >= PLURAL_FROM && term.endsWith('s') ? term.slice(0, -1) : term))
}

export function scoreOf({ titulo, detalhe, corpo }: Prepared, terms: readonly string[]): number {
  const points = terms.map((term) => {
    const start = ` ${term}`
    if (titulo.includes(start)) return 3
    if (detalhe.includes(start)) return 2
    return corpo.includes(start) ? 1 : 0
  })
  if (points.length === 0 || points.includes(0)) return 0
  const total = points.reduce<number>((sum, point) => sum + point, 0)
  return total / points.length + (titulo.startsWith(` ${terms.join(' ')}`) ? 1 : 0)
}
