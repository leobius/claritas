import { foldSpelling } from '../text/oldSpelling'
import { termsOf, type Term } from './match'

const BEFORE_HIT = 50
const EXCERPT = 170

export interface ExcerptPart {
  readonly text: string
  readonly isHit: boolean
}

export function spelledTerms(query: string): readonly Term[] {
  return termsOf(query).map(([first, ...others]) => [foldSpelling(first), ...others.map(foldSpelling)])
}

export function wordsOf(text: string): string {
  return ` ${foldSpelling(text).replace(/[^a-z0-9]+/g, ' ').trim()} `
}

export function hasEvery(words: string, terms: readonly Term[]): boolean {
  return terms.every((forms) => forms.some((form) => words.includes(` ${form}`)))
}

const startsAny = (word: string, terms: readonly Term[]) => terms.some((forms) => forms.some((form) => word.startsWith(form)))

export function excerptOf(text: string, terms: readonly Term[]): readonly ExcerptPart[] {
  const pieces = [...text.matchAll(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu)].map(({ 0: piece, index }) => ({ text: piece, start: index, isHit: startsAny(foldSpelling(piece), terms) }))
  const hitAt = pieces.find(({ isHit }) => isHit)?.start ?? 0
  const from = hitAt <= BEFORE_HIT ? 0 : hitAt - BEFORE_HIT
  const shown = pieces.filter(({ text: words, start }) => start >= from && start + words.length <= from + EXCERPT).map(({ text: words, isHit }) => ({ text: words, isHit }))
  const isCutBefore = from > 0
  const isCutAfter = text.length > from + EXCERPT
  return [{ text: isCutBefore ? '… ' : '', isHit: false }, ...shown, { text: isCutAfter ? '…' : '', isHit: false }].filter(({ text: words }) => words !== '')
}
