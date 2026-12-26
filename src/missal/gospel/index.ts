import type { GospelBook } from './passage'

export type GospelText = Readonly<Record<string, Readonly<Record<string, string>>>>

const FILES: Readonly<Record<GospelBook, string>> = { Mt: 'mateus', Mc: 'marcos', Lc: 'lucas', Jo: 'joao' }

const TEXTS = import.meta.glob<{ readonly default: GospelText }>('./text/*.json')

export async function loadGospel(book: GospelBook): Promise<GospelText> {
  const file = await TEXTS[`./text/${FILES[book]}.json`]()
  return file.default
}
