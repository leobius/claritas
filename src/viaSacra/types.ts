import type { Line } from '../rosary/script'

export interface Station {
  readonly titulo: string
  readonly considerai: string
  readonly oracao: string
  readonly base: 'evangelho' | 'tradicao'
  readonly referencia: string
  readonly nota: string
}

export interface WayStep {
  readonly titulo: string
  readonly estacao: number
  readonly abre?: boolean
}

export interface Way {
  readonly passos: readonly WayStep[]
  readonly linhas: readonly Line[]
}
