import { createContext, use } from 'react'
import type {
  Block, BlockInput, CloudCopy, CloudCopyInput, Comment, Intention, IntentionInput, IntentionPage, ModerationInput, Profile, ProfileInput, ReactionCount, ReactionKind, Reported, ReportInput,
} from './contract'

export type SessionStatus = 'desligada' | 'carregando' | 'fora' | 'sem-perfil' | 'dentro'

export type Deletion = 'pedido' | 'idade'

export type SignInAgain = { readonly com: 'google' } | { readonly com: 'senha'; readonly senha: string }

export interface Session {
  readonly status: SessionStatus
  readonly profile: Profile | null
  readonly email: string | null
  readonly isEmailConfirmed: boolean
  readonly deletion: Deletion | null
}

export interface AccountActions {
  readonly enterWithGoogle: () => Promise<void>
  readonly enterWithPassword: (email: string, password: string) => Promise<void>
  readonly createWithPassword: (email: string, password: string) => Promise<void>
  readonly sendNewPassword: (email: string) => Promise<void>
  readonly sendConfirmation: () => Promise<void>
  readonly confirmEmail: () => Promise<void>
  readonly saveProfile: (input: ProfileInput) => Promise<void>
  readonly leave: () => Promise<void>
  readonly deleteAccount: (again?: SignInAgain) => Promise<void>
  readonly refuseAge: () => void
}

export interface CopyApi {
  readonly readCopy: () => Promise<CloudCopy | null>
  readonly saveCopy: (input: CloudCopyInput) => Promise<{ readonly versao: number; readonly salvaEm: string }>
}

export interface WallApi {
  readonly intentions: (query: { readonly before?: string; readonly mine?: boolean }) => Promise<IntentionPage>
  readonly intention: (id: string) => Promise<Intention>
  readonly publish: (input: IntentionInput) => Promise<Intention>
  readonly removeIntention: (id: string) => Promise<void>
  readonly react: (id: string, kind: ReactionKind, isOn: boolean) => Promise<ReactionCount>
  readonly comments: (id: string) => Promise<readonly Comment[]>
  readonly comment: (id: string, texto: string) => Promise<Comment>
  readonly removeComment: (id: string) => Promise<void>
  readonly report: (input: ReportInput) => Promise<void>
  readonly block: (input: BlockInput) => Promise<void>
  readonly blocks: () => Promise<readonly Block[]>
  readonly unblock: (id: string) => Promise<void>
  readonly reported: () => Promise<readonly Reported[]>
  readonly moderate: (input: ModerationInput) => Promise<void>
}

export interface Cloud {
  readonly session: Session
  readonly account: AccountActions
  readonly wall: WallApi
}

export const CloudContext = createContext<Cloud | null>(null)

export function useCloud(): Cloud {
  const cloud = use(CloudContext)
  if (!cloud) throw new Error('useCloud fora do CloudProvider')
  return cloud
}
