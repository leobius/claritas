import type { ArtImage } from '../content/images'
import type { GuidedPrayer } from '../prayers/data/guiadas'
import type { Page } from '../navigation/routes'

export interface Period {
  readonly inicio: string
  readonly fim: string
}

export interface CribGesture {
  readonly id: string
  readonly titulo: string
  readonly texto: string
  readonly chegou: string
}

export interface Question {
  readonly pergunta: string
  readonly resposta: string
  readonly fonte?: string
}

export interface TimelineItem {
  readonly quando: string
  readonly titulo: string
  readonly texto: string
}

export interface Shortcut {
  readonly titulo: string
  readonly detalhe: string
  readonly page: Page
}

export type SpecialBlock =
  | { readonly tipo: 'presepio'; readonly titulo: string; readonly texto: string; readonly gestos: readonly CribGesture[]; readonly meninoEm: (ano: number) => string; readonly reisEm: (ano: number) => string }
  | { readonly tipo: 'dias-de-missa'; readonly titulo: string; readonly texto: string }
  | { readonly tipo: 'oracoes-guiadas'; readonly titulo: string; readonly texto: string; readonly opcoes: readonly { readonly guiadaId: string; readonly tempo: string }[] }
  | { readonly tipo: 'compartilhar'; readonly titulo: string; readonly texto: string; readonly botao: string; readonly mensagem: string }
  | { readonly tipo: 'gracas'; readonly titulo: string; readonly texto: string }
  | { readonly tipo: 'perguntas'; readonly titulo: string; readonly itens: readonly Question[] }
  | { readonly tipo: 'roteiro'; readonly titulo: string; readonly itens: readonly TimelineItem[] }
  | { readonly tipo: 'leitura'; readonly titulo: string; readonly referencia: string; readonly paragrafos: readonly string[]; readonly credito: string; readonly nota?: string }
  | { readonly tipo: 'canto'; readonly titulo: string; readonly credito: string }
  | { readonly tipo: 'musicas'; readonly titulo: string; readonly texto: string }
  | { readonly tipo: 'atalhos'; readonly titulo: string; readonly itens: readonly Shortcut[] }

export interface SpecialPart {
  readonly id: string
  readonly rotulo: string
  readonly blocos: readonly SpecialBlock[]
  readonly fontes: readonly string[]
}

export interface SpecialNotice {
  readonly id: string
  readonly desde: (ano: number) => string
  readonly parte: string
  readonly chamada: string
  readonly titulo: string
  readonly texto: string
  readonly botao: string
  readonly contagem?: { readonly ate: (ano: number) => string; readonly hoje: string; readonly evento: string }
}

/** Horas em que o cartão "Para agora" abre uma oração do especial. */
export interface SpecialMoment {
  readonly guiadaId: string
  readonly texto: string
  readonly de: (ano: number) => string
  readonly ate: (ano: number) => string
}

export interface Special {
  readonly id: string
  readonly titulo: string
  readonly intro: string
  readonly arte: ArtImage
  readonly periodo: (ano: number) => Period
  readonly avisos: readonly SpecialNotice[]
  readonly momentos: readonly SpecialMoment[]
  readonly partes: readonly SpecialPart[]
  readonly guiadas: readonly GuidedPrayer[]
  readonly gravacoes: Readonly<Record<string, string>>
}
