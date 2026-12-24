import type { Season } from '../liturgy/types'

export type ChantTheme = Season | 'maria' | 'eucaristia' | 'espirito-santo' | 'defuntos' | 'festa' | 'sempre'

export interface Chant {
  readonly slug: string
  readonly titulo: string
  readonly tema: string
  readonly sobre: string
  readonly temas: readonly ChantTheme[]
  readonly arquivo: string
  readonly interprete: string
  readonly licenca: string
  readonly fonte: string
  readonly duracao: number
  readonly genero?: string
}
