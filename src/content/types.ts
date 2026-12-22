import type { Celebration } from '../liturgy/types'
import type { ArtImage } from './images'

export type Illustration =
  | 'coroa-do-advento'
  | 'estrela'
  | 'cruz'
  | 'lirio'
  | 'palma'
  | 'pomba'
  | 'calice'
  | 'coroa'
  | 'vela'
  | 'ramo'

export interface Costume {
  readonly texto: string
  readonly fonte: string
  readonly lenda?: boolean
}

export interface PrayerSuggestion {
  readonly prayerId: string
  readonly motivo: string
}

export interface CardContent {
  readonly titulo?: string
  readonly texto: string
  readonly pratica?: string
  readonly oracao?: string
  readonly ilustracao?: Illustration
  readonly costumes?: readonly Costume[]
  readonly paraViverHoje?: string
  readonly oracoes?: readonly PrayerSuggestion[]
}

export interface DayCard {
  readonly destaque?: Celebration
  readonly titulo: string
  readonly faixa: string
  readonly texto: string
  readonly pratica?: string
  readonly tradicao: string
  readonly oracao?: string
  readonly ilustracao: Illustration
  readonly arte?: ArtImage
  readonly costumes: readonly Costume[]
  readonly paraViverHoje?: string
  readonly oracoes: readonly PrayerSuggestion[]
}
