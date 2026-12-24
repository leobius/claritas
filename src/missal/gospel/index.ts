import type { GospelBook, GospelPassage, VerseRange } from './passage'

export type GospelText = Readonly<Record<string, Readonly<Record<string, string>>>>

export interface GospelVerse {
  readonly chapter: number
  readonly verse: number
  readonly text: string
}

const FILES: Readonly<Record<GospelBook, string>> = { Mt: 'mateus', Mc: 'marcos', Lc: 'lucas', Jo: 'joao' }

const TEXTS = import.meta.glob<{ readonly default: GospelText }>('./text/*.json')

export async function loadGospel(book: GospelBook): Promise<GospelText> {
  const file = await TEXTS[`./text/${FILES[book]}.json`]()
  return file.default
}

function rangeVerses(text: GospelText, { from, to }: VerseRange): readonly GospelVerse[] {
  const chapters = Array.from({ length: to[0] - from[0] + 1 }, (_, index) => from[0] + index)
  return chapters.flatMap((chapter) =>
    Object.entries(text[chapter] ?? {})
      .map(([verse, words]) => ({ chapter, verse: Number(verse), text: words }))
      .filter(({ verse }) => (chapter > from[0] || verse >= from[1]) && (chapter < to[0] || verse <= to[1])),
  )
}

export function passageVerses(text: GospelText, { ranges }: GospelPassage): readonly (readonly GospelVerse[])[] {
  return ranges.map((range) => rangeVerses(text, range))
}
