export type SignGroup = 'pessoa' | 'veste' | 'segura' | 'perto'

export interface Sign {
  readonly id: string
  readonly grupo: SignGroup
  readonly rotulo: string
}

export interface SacredImage {
  readonly id: string
  readonly nome: string
  readonly saintId?: string
  readonly sinais: readonly string[]
  readonly comoE: string
  readonly porque: string
  readonly tradicao?: boolean
  readonly comum: boolean
}
