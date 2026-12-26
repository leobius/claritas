import type { ArtImage } from '../content/images'
import type { Milestone } from '../content/milestone'
import type { Prayer } from '../prayers/types'

export const SYMBOL_NAMES = ['rosa', 'lirio', 'bastao', 'coracao', 'manto', 'estrela', 'medalha', 'raios', 'chama', 'lua', 'cruz', 'sandalia'] as const

export type SymbolName = (typeof SYMBOL_NAMES)[number]

export type NovenaArt = 'capa' | 'cena' | 'simbolo'

export interface NovenaImage extends ArtImage {
  readonly legenda: string
}

export type NovenaFeast = 'pentecostes' | 'misericordia' | 'sagrado-coracao'

export type NovenaSeason = { readonly tipo: 'fixa'; readonly inicio: string; readonly festa: string } | { readonly tipo: 'movel'; readonly festa: NovenaFeast }

interface Pictured {
  readonly arte?: NovenaArt
}

export type NovenaStep = Pictured &
  (
    | { readonly tipo: 'conhecida'; readonly oracao: string; readonly seguidas?: readonly string[]; readonly vezes?: number; readonly entre?: string }
    | { readonly tipo: 'terco'; readonly titulo: string; readonly grande: string; readonly pequena: string; readonly dezenas: number }
    | { readonly tipo: 'oracao'; readonly titulo: string; readonly texto: readonly string[] }
    | { readonly tipo: 'pedido'; readonly texto: string }
    | { readonly tipo: 'do-dia' }
  )

export interface NovenaDay {
  readonly titulo: string
  readonly texto: readonly string[]
}

export interface Novena {
  readonly id: string
  readonly titulo: string
  readonly santos?: readonly string[]
  readonly dias: number
  readonly cor: string
  readonly simbolo: SymbolName
  readonly gancho: string
  readonly resumo: string
  readonly epoca: NovenaSeason
  readonly soNaEpoca?: boolean
  readonly quando: string
  readonly motivo: string
  readonly historia: readonly Milestone[]
  readonly sinal: { readonly titulo: string; readonly texto: string }
  readonly imagens: Readonly<Record<NovenaArt, NovenaImage>>
  readonly passos: readonly NovenaStep[]
  readonly porDia?: readonly NovenaDay[]
  readonly emCasa?: string
  readonly bilingue?: { readonly titulo: string; readonly oracao: Prayer }
  readonly fontes: readonly string[]
}
