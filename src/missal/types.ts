export type SundayCycle = 'A' | 'B' | 'C'
export type WeekdayCycle = 'I' | 'II'

export interface WeekContext {
  readonly rotulo: string
  readonly titulo: string
  readonly texto: readonly string[]
  readonly comoViver: string
}

export interface MassPart {
  readonly id: string
  readonly rito: string
  readonly nome: string
  readonly postura: 'de pé' | 'sentado' | 'de joelhos'
  readonly oQueAcontece: string
  readonly resposta?: string
}
