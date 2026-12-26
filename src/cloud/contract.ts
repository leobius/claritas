export const TERMS_VERSION = 1
export const MIN_AGE = 16
export const INTENTION_LIFE_DAYS = 30
export const PAGE_SIZE = 20

export const LIMITS = {
  nome: { min: 2, max: 40 },
  intencao: { min: 5, max: 400 },
  comentario: { min: 2, max: 280 },
  motivo: { max: 300 },
  copiaBytes: 300_000,
  intencoesPorDia: 3,
  comentariosPorDia: 30,
  gravacoesPorDia: 300,
} as const

export type ApiErrorCode =
  | 'sem-conta'
  | 'sem-perfil'
  | 'idade'
  | 'termos'
  | 'email-nao-confirmado'
  | 'lotado'
  | 'texto-invalido'
  | 'muitos-pedidos'
  | 'nao-encontrado'
  | 'sem-permissao'
  | 'conflito'
  | 'grande-demais'
  | 'suspenso'
  | 'falha'

export interface ApiErrorBody {
  readonly erro: ApiErrorCode
}

export interface Profile {
  readonly id: string
  readonly nome: string
  readonly criadoEm: string
  readonly modera: boolean
  readonly suspenso: boolean
}

export interface ProfileInput {
  readonly nome: string
  readonly nascimento?: string
  readonly termos?: number
  readonly autorizaFe?: true
}

export interface CloudCopy {
  readonly versao: number
  readonly salvaEm: string
  readonly dados: string
}

export interface CloudCopyInput {
  readonly base: number
  readonly dados: string
}

export type ReactionKind = 'coracao' | 'rezei'

export interface Author {
  readonly id: string
  readonly nome: string
}

export interface Intention {
  readonly id: string
  readonly texto: string
  readonly autor: Author | null
  readonly criadaEm: string
  readonly acabaEm: string
  readonly minha: boolean
  readonly coracoes: number
  readonly oracoes: number
  readonly comentarios: number
  readonly minhas: readonly ReactionKind[]
}

export interface IntentionPage {
  readonly itens: readonly Intention[]
  readonly proximo: string | null
}

export interface IntentionInput {
  readonly texto: string
  readonly semNome: boolean
}

export interface ReactionCount {
  readonly coracoes: number
  readonly oracoes: number
  readonly minhas: readonly ReactionKind[]
}

export interface Comment {
  readonly id: string
  readonly texto: string
  readonly autor: Author | null
  readonly criadoEm: string
  readonly meu: boolean
}

export interface CommentInput {
  readonly texto: string
}

export type ReportTarget = 'intencao' | 'comentario'
export type ReportReason = 'ofensa' | 'golpe' | 'expoe-alguem' | 'perigo' | 'outro'

export interface ReportInput {
  readonly alvo: ReportTarget
  readonly id: string
  readonly razao: ReportReason
  readonly motivo?: string
}

export interface BlockInput {
  readonly alvo: ReportTarget
  readonly id: string
}

export interface Block {
  readonly id: string
  readonly nome: string | null
  readonly desde: string
}

export interface Reported {
  readonly alvo: ReportTarget
  readonly id: string
  readonly texto: string
  readonly autorId: string
  readonly autorNome: string
  readonly semNome: boolean
  readonly criadaEm: string
  readonly denuncias: number
  readonly razoes: readonly ReportReason[]
  readonly motivos: readonly string[]
}

export interface ModerationInput {
  readonly alvo: ReportTarget
  readonly id: string
  readonly decisao: 'manter' | 'apagar' | 'suspender'
}
