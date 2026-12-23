export type IntentionKind = 'querida' | 'longe' | 'doente' | 'triste' | 'briga' | 'partiu'

export interface IntentionPrayer {
  readonly id: IntentionKind
  readonly rotulo: string
  readonly oracao: string
  readonly gesto: string
}
