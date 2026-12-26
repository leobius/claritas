import { prepare, scoreOf, termsOf } from '../search/match'
import { fold } from '../text/fold'
import { IGREJA } from './data/igreja'
import { OBJETOS } from './data/objetos'
import { PALAVRAS } from './data/palavras'
import { PESSOAS } from './data/pessoas'
import { ROUPAS } from './data/roupas'
import { SACRAMENTOS } from './data/sacramentos'
import { SIGLAS } from './data/siglas'
import { TEMPO } from './data/tempo'
import type { GlossaryGroup, GlossaryWord } from './types'

export const GROUP_NAMES: Readonly<Record<GlossaryGroup, string>> = {
  igreja: 'Na Igreja',
  objetos: 'Objetos da Santa Missa',
  roupas: 'Roupas e insígnias',
  pessoas: 'Pessoas e cargos',
  palavras: 'Missa e oração',
  sacramentos: 'Os sacramentos',
  siglas: 'Siglas e símbolos',
  tempo: 'Tempo e festas',
}

export const GROUP_LINES: Readonly<Record<GlossaryGroup, string>> = {
  igreja: 'Altar, ambão, sacrário, pia batismal',
  objetos: 'Cálice, turíbulo, ostensório, círio',
  roupas: 'Casula, estola, mitra, solidéu',
  pessoas: 'Papa, bispo, pároco, diácono',
  palavras: 'Amém, homilia, ladainha, indulgência',
  sacramentos: 'Batismo, crisma, eucaristia, unção',
  siglas: 'INRI, IHS, o peixe, o cordeiro',
  tempo: 'Advento, Quaresma, oitava, jejum',
}

export const GROUPS = Object.keys(GROUP_NAMES) as readonly GlossaryGroup[]

export const WORDS: readonly GlossaryWord[] = [...IGREJA, ...OBJETOS, ...ROUPAS, ...PESSOAS, ...PALAVRAS, ...SACRAMENTOS, ...SIGLAS, ...TEMPO].toSorted((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'))

const READY = WORDS.map((word) => ({ word, ready: prepare({ titulo: word.termo, detalhe: word.curta, outrosNomes: word.outrosNomes, corpo: [word.oQueE, word.uso] }) }))

export interface LetterGroup {
  readonly letra: string
  readonly palavras: readonly GlossaryWord[]
}

export function wordById(id: string): GlossaryWord | undefined {
  return WORDS.find((word) => word.id === id)
}

export function wordsOf(group: GlossaryGroup | 'todas'): readonly GlossaryWord[] {
  return group === 'todas' ? WORDS : WORDS.filter(({ grupo }) => grupo === group)
}

export function findWords(query: string): readonly GlossaryWord[] {
  const terms = termsOf(query)
  return READY.map(({ word, ready }) => ({ word, score: scoreOf(ready, terms) }))
    .filter(({ score }) => score > 0)
    .toSorted((a, b) => b.score - a.score)
    .map(({ word }) => word)
}

export function byLetter(words: readonly GlossaryWord[]): readonly LetterGroup[] {
  const letters = [...new Set(words.map(({ termo }) => fold(termo)[0].toUpperCase()))]
  return letters.map((letra) => ({ letra, palavras: words.filter(({ termo }) => fold(termo)[0].toUpperCase() === letra) }))
}
