import type { HelpLineId } from '../../help/types'

export const SITUATION_IDS = [
  'perdi-alguem',
  'casa-dificil',
  'doenca',
  'sozinho',
  'riram-de-mim',
  'minha-cor',
  'me-machucaram',
  'cabeca-nao-para',
  'me-arrependo',
  'nao-consigo-largar',
  'nao-deu-certo',
  'trabalho',
  'prova',
  'sem-rumo',
  'algo-grande',
  'quero-amar',
  'amizade',
  'duvida',
  'nao-sinto-nada',
  'familia-nao-entende',
  'vergonha-da-fe',
] as const

export type SituationId = (typeof SITUATION_IDS)[number]

export const TRAIT_IDS = [
  'mal-na-escola',
  'genio-forte',
  'choro-facil',
  'bom-humor',
  'teimosia',
  'fala-pouco',
  'mundo-da-lua',
  'curiosidade',
  'musica-e-arte',
  'aventura',
  'bons-amigos',
  'tenho-medo',
  'quero-fama',
  'falo-na-cara',
  'amo-os-bichos',
  'mao-na-massa',
] as const

export type TraitId = (typeof TRAIT_IDS)[number]

export const SAINT_GROUP_IDS = [
  'brasil',
  'maria',
  'evangelho',
  'jovens',
  'casados',
  'convertidos',
  'martires',
  'recentes',
  'criancas',
  'festa',
] as const

export type SaintGroupId = (typeof SAINT_GROUP_IDS)[number]

export type Address = 'ele' | 'ela' | 'eles' | 'elas' | 'festa'
export type Tone = 'luz' | 'peso'
export type TieSense = 'ajudou' | 'recebeu' | 'juntos' | 'ligado'

export interface SituationFact {
  readonly id: SituationId
  readonly fato: string
}

export interface TraitFact {
  readonly id: TraitId
  readonly fato: string
}

export interface AgeFact {
  readonly anos: number
  readonly fato: string
}

export interface EncounterCover {
  readonly id: string
  readonly gancho: string
  readonly onde: string
  readonly seculo: number | null
  readonly virada: string
  readonly marcas: readonly [string, string, string]
  readonly situacoes: readonly SituationFact[]
  readonly jeitos: readonly TraitFact[]
  readonly idades: readonly AgeFact[]
  readonly grupos: readonly SaintGroupId[]
  readonly trato: Address
  readonly tom: Tone
  readonly vitrine: boolean
}

export interface EncounterScene {
  readonly rotulo: string
  readonly texto: string
}

export interface SaintQuote {
  readonly texto: string
  readonly fonte: string
}

export interface SaintTie {
  readonly id: string | null
  readonly sentido: TieSense
  readonly texto: string
}

export interface EncounterStory {
  readonly id: string
  readonly cenas: readonly EncounterScene[]
  readonly gesto: string
  readonly frase: SaintQuote | null
  readonly laco: SaintTie | null
}

export interface Door<Id extends string> {
  readonly id: Id
  readonly frase: string
  readonly abertura: string
  readonly fim: string
  readonly comecar: string
  readonly primeiros: readonly string[]
  readonly ajuda: readonly HelpLineId[]
}
