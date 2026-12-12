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

export interface CardContent {
  readonly titulo?: string
  readonly texto: string
  readonly pratica?: string
  readonly oracao?: string
  readonly ilustracao?: Illustration
}

export interface DayCard {
  readonly titulo: string
  readonly faixa: string
  readonly texto: string
  readonly pratica?: string
  readonly tradicao: string
  readonly oracao?: string
  readonly ilustracao: Illustration
  readonly arte?: ArtImage
}
