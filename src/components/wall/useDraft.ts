import { useSyncExternalStore } from 'react'
import { useCloud } from '../../cloud/client'
import { accountKey, draftStore, type Draft } from '../../wall/drafts'
import type { WallTask } from '../../wall/failures'

interface DraftApi {
  readonly draft: Draft
  readonly write: (change: Partial<Pick<Draft, 'texto' | 'semNome'>>) => void
  readonly send: <T>(task: WallTask, work: () => Promise<T>) => Promise<T | null>
}

export function useDraft(key: string): DraftApi {
  const { session } = useCloud()
  const account = accountKey(session)
  const read = () => draftStore.read(account, key)
  return {
    draft: useSyncExternalStore(draftStore.subscribe, read, read),
    write: (change) => draftStore.write(account, key, change),
    send: (task, work) => draftStore.send(account, key, task, work),
  }
}
