import { draftStore } from '../wall/drafts'
import type { AccountActions, WallApi } from './client'
import { createCopySync, type CopySync } from './copySync'
import { openBackend } from './openBackend'
import { createSession, type SessionStore } from './session'

const LAST_COPY_MS = 4_000

export interface CloudService {
  readonly session: SessionStore
  readonly copy: CopySync
  readonly account: AccountActions
  readonly wall: WallApi
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export function accountWithCopy(actions: AccountActions, copy: Pick<CopySync, 'flush' | 'forget'>): AccountActions {
  return {
    ...actions,
    leave: async () => {
      await Promise.race([copy.flush(), wait(LAST_COPY_MS)])
      await actions.leave()
      draftStore.forget()
    },
    deleteAccount: async (again) => {
      await actions.deleteAccount(again)
      copy.forget()
      draftStore.forget()
    },
  }
}

export function openCloud(): CloudService | null {
  const backend = openBackend({
    person: () => session.person(),
    onRefused: (code) => session.refused(code),
  })
  if (!backend) return null
  const session: SessionStore = createSession(backend)
  const copy = createCopySync({ api: backend.copy })
  return { session, copy, account: accountWithCopy(session.actions, copy), wall: backend.wall }
}
