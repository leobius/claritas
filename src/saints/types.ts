export interface Miracle {
  readonly titulo: string
  readonly texto: string
}

export interface Saint {
  readonly id: string
  readonly nome: string
  readonly subtitulo: string
  readonly celebrationIds: readonly string[]
  readonly dataFesta: string
  readonly resumo: string
  readonly historia: readonly string[]
  readonly milagres: readonly Miracle[]
  readonly padroeiro?: string
  readonly comoReconhecer?: string
  readonly oracao?: string
  readonly nota?: string
  readonly fontes: readonly string[]
}
