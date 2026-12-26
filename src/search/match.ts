import { fold } from '../text/fold'

const FILLERS = new Set(['a', 'ao', 'aos', 'as', 'com', 'como', 'da', 'das', 'de', 'do', 'dos', 'e', 'em', 'eu', 'meu', 'minha', 'na', 'no', 'o', 'onde', 'os', 'ou', 'para', 'por', 'pra', 'qual', 'quais', 'quando', 'que', 'quero', 'se', 'sobre', 'um', 'uma'])
const PLURAL_FROM = 4
const IRREGULAR_FROM = 5
const PLURALS = [
  ['oes', 'ao'],
  ['aes', 'ao'],
  ['aos', 'ao'],
  ['ais', 'al'],
  ['eis', 'el'],
  ['ois', 'ol'],
  ['ens', 'em'],
  ['res', 'r'],
  ['zes', 'z'],
] as const

const asWords = (text: string) => ` ${fold(text).replace(/[^a-z0-9]+/g, ' ').trim()} `

export interface Searchable {
  readonly titulo: string
  readonly detalhe: string
  readonly outrosNomes?: readonly string[]
  readonly corpo: readonly string[]
}

export interface Prepared {
  readonly titulo: string
  readonly detalhe: string
  readonly corpo: string
}

export function prepare({ titulo, detalhe, outrosNomes = [], corpo }: Searchable): Prepared {
  return { titulo: asWords(titulo), detalhe: asWords([detalhe, ...outrosNomes].join(' ')), corpo: asWords(corpo.join(' ')) }
}

export type Term = readonly [string, ...string[]]

const swapEnd = (term: string, from: string, to: string) => (term.endsWith(from) ? [term.slice(0, -from.length) + to] : [])

function formsOf(word: string): Term {
  const bare = word.length >= PLURAL_FROM && word.endsWith('s') ? word.slice(0, -1) : word
  if (word.length < IRREGULAR_FROM) return [bare]
  return [bare, ...PLURALS.flatMap(([many, one]) => [...swapEnd(word, many, one), ...swapEnd(word, one, many)])]
}

export function termsOf(query: string): readonly Term[] {
  return asWords(query)
    .trim()
    .split(' ')
    .filter((term) => term !== '' && !FILLERS.has(term))
    .map(formsOf)
}

export function scoreOf({ titulo, detalhe, corpo }: Prepared, terms: readonly Term[]): number {
  const points = terms.map((term) => {
    const isIn = (text: string) => term.some((form) => text.includes(` ${form}`))
    if (isIn(titulo)) return 3
    if (isIn(detalhe)) return 2
    return isIn(corpo) ? 1 : 0
  })
  if (points.length === 0 || points.includes(0)) return 0
  const total = points.reduce<number>((sum, point) => sum + point, 0)
  const query = ` ${terms.map(([base]) => base).join(' ')}`
  const nearness = [titulo.startsWith(query), titulo === `${query} `].filter(Boolean).length
  return total / points.length + nearness
}
