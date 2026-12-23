import type { PathTarget } from '../paths/types'

export type QuestionGroup = 'deus' | 'igreja' | 'vida'

export interface Question {
  readonly id: string
  readonly grupo: QuestionGroup
  readonly pergunta: string
  readonly curta: string
  readonly resposta: readonly string[]
  readonly honesto?: string
  readonly veja?: { readonly rotulo: string; readonly leva: PathTarget }
  readonly perto?: readonly string[]
  readonly fontes: readonly string[]
}
