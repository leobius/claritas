import { WORDS } from '.'
import type { GlossaryWord } from './types'

export interface TextPiece {
  readonly text: string
  readonly word?: GlossaryWord
}

const WELL_KNOWN = new Set(['altar', 'padre', 'papa', 'bispo', 'missal', 'amem', 'aleluia', 'liturgia', 'batismo', 'confissao', 'eucaristia', 'sacramento', 'ordem', 'paroquia', 'capela', 'leigo', 'sacramental', 'solenidade'])

const formsOf = ({ termo }: GlossaryWord) => termo.replace(/ \(.*\)$/, '').split(' e ')
const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const FORMS: ReadonlyMap<string, GlossaryWord> = new Map(
  WORDS.filter(({ id, grupo }) => !WELL_KNOWN.has(id) && grupo !== 'siglas').flatMap((word) => formsOf(word).map((form) => [form.toLowerCase(), word] as const)),
)

const PATTERN = new RegExp(`(?<![\\p{L}])(${[...FORMS.keys()].toSorted((a, b) => b.length - a.length).map(escaped).join('|')})(s?)(?![\\p{L}])`, 'giu')

export function piecesOf(text: string): readonly TextPiece[] {
  const matches = [...text.matchAll(PATTERN)]
  const found = matches.map((match) => ({ start: match.index, end: match.index + match[0].length, word: FORMS.get(match[1].toLowerCase()) }))
  const first = found.filter(({ word }, index) => found.findIndex((other) => other.word === word) === index)
  const pieces = first.flatMap(({ start, end, word }, index) => [{ text: text.slice(first[index - 1]?.end ?? 0, start) }, { text: text.slice(start, end), word }])
  return [...pieces, { text: text.slice(first.at(-1)?.end ?? 0) }].filter(({ text: words }) => words !== '')
}
