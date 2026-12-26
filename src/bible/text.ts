import { loadGospel, type GospelText } from '../missal/gospel'
import type { GospelBook } from '../missal/gospel/passage'

export interface BibleVerse {
  readonly label: string
  readonly text: string
}

export type BookText = readonly (readonly BibleVerse[])[]

type StoredBook = readonly (readonly (readonly [label: string, text: string])[])[]

const GOSPELS: readonly GospelBook[] = ['Mt', 'Mc', 'Lc', 'Jo']

export const BOOK_FILES: Readonly<Record<string, string>> = {
  Gn: 'genesis', Ex: 'exodo', Lv: 'levitico', Nm: 'numeros', Dt: 'deuteronomio',
  Js: 'josue', Jz: 'juizes', Rt: 'rute', '1Sm': '1-samuel', '2Sm': '2-samuel', '1Rs': '1-reis', '2Rs': '2-reis', '1Cr': '1-cronicas', '2Cr': '2-cronicas',
  Esd: 'esdras', Ne: 'neemias', Tb: 'tobias', Jt: 'judite', Est: 'ester', '1Mc': '1-macabeus', '2Mc': '2-macabeus',
  Jó: 'jo', Sl: 'salmos', Pr: 'proverbios', Ecl: 'eclesiastes', Ct: 'cantico-dos-canticos', Sb: 'sabedoria', Eclo: 'eclesiastico',
  Is: 'isaias', Jr: 'jeremias', Lm: 'lamentacoes', Br: 'baruc', Ez: 'ezequiel', Dn: 'daniel', Os: 'oseias', Jl: 'joel', Am: 'amos', Ab: 'abdias', Jn: 'jonas',
  Mq: 'miqueias', Na: 'naum', Hab: 'habacuc', Sf: 'sofonias', Ag: 'ageu', Zc: 'zacarias', Ml: 'malaquias',
  At: 'atos', Rm: 'romanos', '1Cor': '1-corintios', '2Cor': '2-corintios', Gl: 'galatas', Ef: 'efesios', Fl: 'filipenses', Cl: 'colossenses',
  '1Ts': '1-tessalonicenses', '2Ts': '2-tessalonicenses', '1Tm': '1-timoteo', '2Tm': '2-timoteo', Tt: 'tito', Fm: 'filemon', Hb: 'hebreus', Tg: 'tiago',
  '1Pd': '1-pedro', '2Pd': '2-pedro', '1Jo': '1-joao', '2Jo': '2-joao', '3Jo': '3-joao', Jd: 'judas', Ap: 'apocalipse',
}

const TEXTS = import.meta.glob<{ readonly default: StoredBook }>('./text/*.json')

function fromGospel(text: GospelText): BookText {
  return Object.values(text).map((verses) => Object.entries(verses).map(([label, words]) => ({ label, text: words })))
}

export async function loadBook(id: string): Promise<BookText> {
  const gospel = GOSPELS.find((book) => book === id)
  if (gospel) return fromGospel(await loadGospel(gospel))
  const load = TEXTS[`./text/${BOOK_FILES[id]}.json`]
  if (!load) throw new Error(`Livro sem texto: ${id}`)
  const stored = (await load()).default
  return stored.map((verses) => verses.map(([label, text]) => ({ label, text })))
}
