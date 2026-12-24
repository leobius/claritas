const BOOK_NAMES: Readonly<Record<string, string>> = {
  Gn: 'Gênesis',
  Ex: 'Êxodo',
  Lv: 'Levítico',
  Nm: 'Números',
  Dt: 'Deuteronômio',
  Js: 'Josué',
  Jz: 'Juízes',
  Rt: 'Rute',
  '1Sm': '1º Samuel',
  '2Sm': '2º Samuel',
  '1Rs': '1º Reis',
  '2Rs': '2º Reis',
  '1Cr': '1º Crônicas',
  '2Cr': '2º Crônicas',
  Esd: 'Esdras',
  Ne: 'Neemias',
  Tb: 'Tobias',
  Jt: 'Judite',
  Est: 'Ester',
  '1Mc': '1º Macabeus',
  '2Mc': '2º Macabeus',
  Jó: 'Jó',
  Sl: 'Salmo',
  Pr: 'Provérbios',
  Ecl: 'Eclesiastes',
  Ct: 'Cântico dos Cânticos',
  Sb: 'Sabedoria',
  Eclo: 'Eclesiástico',
  Is: 'Isaías',
  Jr: 'Jeremias',
  Lm: 'Lamentações',
  Br: 'Baruc',
  Ez: 'Ezequiel',
  Dn: 'Daniel',
  Os: 'Oseias',
  Jl: 'Joel',
  Am: 'Amós',
  Ab: 'Abdias',
  Jn: 'Jonas',
  Mq: 'Miqueias',
  Na: 'Naum',
  Hab: 'Habacuc',
  Sf: 'Sofonias',
  Ag: 'Ageu',
  Zc: 'Zacarias',
  Ml: 'Malaquias',
  Mt: 'Mateus',
  Mc: 'Marcos',
  Lc: 'Lucas',
  Jo: 'João',
  At: 'Atos dos Apóstolos',
  Rm: 'Romanos',
  '1Cor': '1ª Coríntios',
  '2Cor': '2ª Coríntios',
  Gl: 'Gálatas',
  Ef: 'Efésios',
  Fl: 'Filipenses',
  Cl: 'Colossenses',
  '1Ts': '1ª Tessalonicenses',
  '2Ts': '2ª Tessalonicenses',
  '1Tm': '1ª Timóteo',
  '2Tm': '2ª Timóteo',
  Tt: 'Tito',
  Fm: 'Filêmon',
  Hb: 'Hebreus',
  Tg: 'Tiago',
  '1Pd': '1ª Pedro',
  '2Pd': '2ª Pedro',
  '1Jo': '1ª João',
  '2Jo': '2ª João',
  '3Jo': '3ª João',
  Jd: 'Judas',
  Ap: 'Apocalipse',
}

const CITATION = /^((?:[1-3])?[A-Za-zÀ-ú]+) (.+)$/
const CHAPTER_AND_VERSES = /^(\d+),(\d+[a-h]*(?:-\d+[a-h]*)?)/

export interface Citation {
  readonly book: string
  readonly abbreviation: string
  readonly place: string
}

export interface ReadingOption {
  readonly main: Citation
  readonly others: readonly string[]
}

export interface CitationExample {
  readonly book: string
  readonly abbreviation: string
  readonly chapter: string
  readonly verses: string
}

export function bookName(abbreviation: string): string {
  return BOOK_NAMES[abbreviation] ?? abbreviation
}

export function parseCitation(text: string): Citation | undefined {
  const match = CITATION.exec(text.trim())
  if (!match) return undefined
  const [, abbreviation, place] = match
  const book = BOOK_NAMES[abbreviation]
  return book ? { book, abbreviation, place } : undefined
}

export function readingOptions(cell: string): readonly ReadingOption[] {
  return cell.split(' + ').flatMap((reading) => {
    const [first, ...others] = reading.split(' ou ')
    const main = parseCitation(first)
    return main ? [{ main, others: others.map((other) => expand(other.trim())) }] : []
  })
}

function expand(text: string): string {
  const citation = parseCitation(text)
  return citation ? `${citation.book} ${citation.place}` : text
}

export function citationExample(cell: string): CitationExample | undefined {
  const citation = readingOptions(cell)[0]?.main
  const match = citation && CHAPTER_AND_VERSES.exec(citation.place)
  return match ? { book: citation.book, abbreviation: citation.abbreviation, chapter: match[1], verses: match[2] } : undefined
}
