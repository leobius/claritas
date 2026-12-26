const TITLE = /^(?:(?:Ao|Para o) mestre de canto|Com (?:instrumentos|flautas|a [Gg]itiena)|Em (?:oitava|melodia)|Uma oitava|Segundo a melodia|Conforme:|“Não destruas”|Salmo\b|Cântico\b|Hino\b|Poema\b|Súplica\b|Oração de|Prece de|Louvor|De (?:Davi|Salomão)|Dos filhos|Canto nupcial|Segundo Iditun|Para servir)[^.]*\.\s*/
const LETTER = /^(Alef|Bet|Guimel|Dalet|He|Vau|Zain|Het|Tet|Iod|Caf|Lamed|Mem|Num|Samec|Ain|Pe|Sade|Cof|Res|Sin|Tau): /
const BREAK = /(?<=[;:!?]”?|[^.]\.”?)\s+/
const COMMA = /(?<=,)\s+/g
const LONGEST_LINE = 46
const SHORTEST_LINE = 12

export interface PsalmOpening {
  readonly title: string
  readonly text: string
}

export function psalmOpening(text: string): PsalmOpening {
  const letter = LETTER.exec(text)
  if (letter) return { title: letter[1], text: text.slice(letter[0].length) }
  const match = TITLE.exec(text)
  if (!match) return { title: '', text }
  const rest = psalmOpening(text.slice(match[0].length))
  return { title: [match[0].trim(), rest.title].filter(Boolean).join(' '), text: rest.text }
}

function splitAtComma(line: string): readonly string[] {
  if (line.length <= LONGEST_LINE) return [line]
  const cuts = [...line.matchAll(COMMA)].map(({ index }) => index).filter((index) => index >= SHORTEST_LINE && line.length - index >= SHORTEST_LINE)
  if (cuts.length === 0) return [line]
  const middle = line.length / 2
  const cut = cuts.reduce((best, index) => (Math.abs(index - middle) < Math.abs(best - middle) ? index : best))
  return [...splitAtComma(line.slice(0, cut)), ...splitAtComma(line.slice(cut).trimStart())]
}

export function psalmLines(text: string): readonly string[] {
  return text.split(BREAK).flatMap(splitAtComma)
}
