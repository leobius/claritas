export type GlossaryGroup = 'igreja' | 'objetos' | 'roupas' | 'pessoas' | 'palavras' | 'sacramentos' | 'siglas' | 'tempo'

export interface GlossaryWord {
  readonly id: string
  readonly termo: string
  readonly grupo: GlossaryGroup
  readonly pronuncia?: string
  readonly curta: string
  readonly oQueE: string
  readonly uso: string
  readonly confunde?: string
  readonly origem?: string
  readonly outrosNomes: readonly string[]
  readonly veja: readonly string[]
  readonly fontes: readonly string[]
}
