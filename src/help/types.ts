export type HelpLineId = 'cvv' | 'pode-falar' | 'disque-100' | 'samu'

export interface HelpLine {
  readonly id: HelpLineId
  readonly nome: string
  readonly telefone: string
  readonly horario: string
  readonly paraQue: string
  readonly site?: string
  readonly fonte: string
}
