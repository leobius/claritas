import type { Session } from '../cloud/client'
import { cloudErrorCode, type CloudErrorCode } from '../cloud/errors'
import { failureText, type WallTask } from './failures'

export interface Draft {
  readonly texto: string
  readonly semNome: boolean
  readonly isSending: boolean
  readonly failure: string
}

export const EMPTY_DRAFT: Draft = { texto: '', semNome: false, isSending: false, failure: '' }

export const NEW_INTENTION = 'novo'

const SAID_BY_SCREEN: readonly CloudErrorCode[] = ['sem-conta', 'sem-perfil', 'email-nao-confirmado']

interface Kept {
  readonly account: string
  readonly drafts: Readonly<Record<string, Draft>>
}

export interface DraftStore {
  readonly read: (account: string, key: string) => Draft
  readonly subscribe: (listener: () => void) => () => void
  readonly write: (account: string, key: string, change: Partial<Pick<Draft, 'texto' | 'semNome'>>) => void
  readonly send: <T>(account: string, key: string, task: WallTask, work: () => Promise<T>) => Promise<T | null>
  readonly hasText: (account: string) => boolean
  readonly forget: () => void
}

const NOTHING: Kept = { account: '', drafts: {} }

export function createDraftStore(): DraftStore {
  let kept = NOTHING
  const listeners = new Set<() => void>()
  const set = (next: Kept) => {
    kept = next
    listeners.forEach((listener) => listener())
  }
  const read = (account: string, key: string): Draft => (kept.account === account ? (kept.drafts[key] ?? EMPTY_DRAFT) : EMPTY_DRAFT)
  const put = (account: string, key: string, draft: Draft) => set({ account, drafts: { ...(kept.account === account ? kept.drafts : {}), [key]: draft } })
  const drop = (key: string) => set({ ...kept, drafts: Object.fromEntries(Object.entries(kept.drafts).filter(([item]) => item !== key)) })

  return {
    read,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    write: (account, key, change) => {
      const draft = read(account, key)
      if (!draft.isSending) put(account, key, { ...draft, ...change })
    },
    send: async (account, key, task, work) => {
      const draft = read(account, key)
      if (draft.isSending) return null
      const sent: Draft = { ...draft, isSending: true, failure: '' }
      put(account, key, sent)
      const isStillThere = () => read(account, key) === sent
      try {
        const done = await work()
        if (!isStillThere()) return null
        drop(key)
        return done
      } catch (error) {
        const failure = SAID_BY_SCREEN.includes(cloudErrorCode(error)) ? '' : failureText(error, task)
        if (isStillThere()) put(account, key, { ...sent, isSending: false, failure })
        return null
      }
    },
    hasText: (account) => (account === '' || account === kept.account) && Object.values(kept.drafts).some(({ texto }) => texto.trim() !== ''),
    forget: () => set(NOTHING),
  }
}

export const draftStore = createDraftStore()

export function accountKey({ email, profile }: Pick<Session, 'email' | 'profile'>): string {
  return email ?? profile?.id ?? ''
}
