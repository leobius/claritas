import { once } from '../app/once'
import { UNITS } from './units'

export type PieceKind = '' | 'citacao' | 'item' | 'miuda' | 'subtitulo'
export type HeadingKind = 'subtitulo' | 'epigrafe'

export type PassageRange = readonly [chapter: number, verse: number, lastChapter: number, lastVerse: number]

export interface Passage {
  readonly n?: number
  readonly l: string
  readonly p: string
  readonly r: readonly PassageRange[]
}

export interface CatechismParagraph {
  readonly n: number
  readonly antes?: readonly (readonly [kind: HeadingKind, text: string])[]
  readonly texto: readonly (readonly [kind: PieceKind, text: string])[]
  readonly biblia?: readonly Passage[]
  readonly notas?: readonly (readonly [number: number, text: string])[]
  readonly quadro?: readonly (readonly [title: string, text: string])[]
}

const TEXTS = import.meta.glob<{ readonly default: readonly CatechismParagraph[] }>('./text/*.json')

export async function loadUnitText(from: string): Promise<readonly CatechismParagraph[]> {
  const load = TEXTS[`./text/${from}.json`]
  if (!load) throw new Error(`Tema sem texto: ${from}`)
  return (await load()).default
}

export const loadWholeText = once(async (): Promise<readonly CatechismParagraph[]> => (await Promise.all(UNITS.map(({ from }) => loadUnitText(String(from))))).flat())

export interface TextPart {
  readonly text: string
  readonly isMark: boolean
}

export function markNumbers({ biblia = [], notas = [] }: CatechismParagraph): ReadonlySet<number> {
  return new Set([...biblia.flatMap(({ n }) => n ?? []), ...notas.map(([number]) => number)])
}

export function splitMarks(text: string, marks: ReadonlySet<number>): readonly TextPart[] {
  return text
    .split(/(\s?\(\d{1,3}\))/)
    .map((part) => ({ part, number: Number(/^\s?\((\d+)\)$/.exec(part)?.[1]) }))
    .map(({ part, number }) => (marks.has(number) ? { text: String(number), isMark: true } : { text: part, isMark: false }))
    .filter(({ text: words }) => words !== '')
}

function plain(text: string, marks: ReadonlySet<number>): string {
  return splitMarks(text, marks)
    .filter(({ isMark }) => !isMark)
    .map(({ text: words }) => words)
    .join('')
}

export function withoutMarks(paragraph: CatechismParagraph): string {
  const marks = markNumbers(paragraph)
  return paragraph.texto.map(([, text]) => plain(text, marks)).join(' ')
}

export interface CatechismHeading {
  readonly n: number
  readonly title: string
}

export function headingsOf(paragraphs: readonly CatechismParagraph[]): readonly CatechismHeading[] {
  return paragraphs.flatMap((paragraph) => {
    const heading = paragraph.antes?.find(([kind]) => kind === 'subtitulo')
    return heading ? [{ n: paragraph.n, title: plain(heading[1], markNumbers(paragraph)) }] : []
  })
}
