import type { ArtImage } from '../content/images'
import type { Milestone } from '../content/milestone'

export interface Speech {
  readonly quem: 'sacerdote' | 'resposta' | 'alternando'
  readonly latim: string
  readonly portugues: string
  readonly nota?: string
}

export interface Reason {
  readonly titulo: string
  readonly texto: string
  readonly arte: ArtImage
}

export interface Topic {
  readonly id: string
  readonly titulo: string
  readonly chamada: string
  readonly arte: ArtImage
  readonly marcos?: readonly Milestone[]
  readonly blocos: readonly { readonly titulo?: string; readonly texto: readonly string[] }[]
}
