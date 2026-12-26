import type { Season } from '../liturgy/types'

export type ChantTheme = Season | 'maria' | 'eucaristia' | 'espirito-santo' | 'defuntos' | 'festa' | 'sempre'

export interface Track {
  readonly slug: string
  readonly titulo: string
  readonly tema: string
  readonly arquivo: string
  readonly interprete: string
  readonly duracao: number
  readonly genero?: string
  readonly falada?: boolean
  readonly naInternet?: boolean
}

export interface Chant extends Track {
  readonly sobre: string
  readonly temas: readonly ChantTheme[]
  readonly licenca: string
  readonly fonte: string
}
