import type { Page, Tab } from '../navigation/routes'
import type { InviteId } from '../share/invites'

export const PATH_IDS = ['primeira-vez', 'depois-da-primeira', 'voltar', 'quero-ser-batizado', 'comecar-a-rezar', 'diante-do-sacrario', 'antes-da-prova', 'um-mes-depois', 'meu-lugar', 'esfriou'] as const

export type PathId = (typeof PATH_IDS)[number]

export type PathScene =
  | 'porta'
  | 'nave'
  | 'banco'
  | 'povo'
  | 'altar'
  | 'leitura'
  | 'comunhao'
  | 'saida'
  | 'sacrario'
  | 'lamparina'
  | 'confissao'
  | 'noite'

export interface PathStep {
  readonly titulo: string
  readonly texto: string
  readonly dizer?: string
  readonly nota?: string
  readonly veja?: PathAction
  readonly cena?: PathScene
}

export type PathTarget =
  | { readonly tipo: 'caminho'; readonly id: PathId }
  | { readonly tipo: 'pagina'; readonly page: Page }
  | { readonly tipo: 'aba'; readonly tab: Tab; readonly parte?: string }
  | { readonly tipo: 'convite'; readonly id: InviteId }
  | { readonly tipo: 'fechar' }

export interface PathAction {
  readonly rotulo: string
  readonly leva: PathTarget
}

export interface GuidedPath {
  readonly id: PathId
  readonly titulo: string
  readonly chamada: string
  readonly abertura: { readonly titulo: string; readonly texto: string; readonly cena: PathScene }
  readonly passos: readonly PathStep[]
  readonly fim: { readonly titulo: string; readonly texto: string; readonly acoes: readonly PathAction[] }
  readonly fontes: readonly string[]
}
