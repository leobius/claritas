import type { ArtImage } from '../content/images'

export type CustomOrigin = 'igreja' | 'povo' | 'casa'

export type CustomChapter = 'dia-a-dia' | 'casa' | 'natal' | 'semana-santa' | 'maio-junho' | 'ano'

export interface CustomText {
  readonly id: string
  readonly nome: string
  readonly origem: CustomOrigin
  readonly quando: string
  readonly chamada: string
  readonly oQueE: string
  readonly deOndeVem: string
  readonly comoFazer: readonly string[]
  readonly noSeuDia?: string
  readonly cuidado?: string
  readonly ondeVive?: string
  readonly perguntaAosAvos: string
  readonly oracaoId?: string
  readonly fontes: readonly string[]
}

export interface Custom extends CustomText {
  readonly capitulo: CustomChapter
}

export interface CustomArt extends ArtImage {
  readonly foco: readonly [number, number]
  readonly mostra: string
}
