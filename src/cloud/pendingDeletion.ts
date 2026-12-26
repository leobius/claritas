import { isRecord, readJson, writeJson, type KeyValueStore } from '../storage/store'
import type { Deletion } from './client'

const KEY = 'conta-a-apagar'

type Pending = Readonly<Record<string, Deletion>>

const reasonOf = (raw: unknown): Deletion => (raw === 'idade' ? 'idade' : 'pedido')

function loadPending(store: KeyValueStore | undefined): Pending {
  const raw = readJson(store, KEY)
  return isRecord(raw) ? Object.fromEntries(Object.entries(raw).map(([id, reason]) => [id, reasonOf(reason)])) : {}
}

export interface PendingDeletion {
  readonly of: (id: string) => Deletion | null
  readonly remember: (id: string, reason: Deletion) => void
  readonly forget: (id: string) => void
}

export function pendingDeletion(store: KeyValueStore | undefined): PendingDeletion {
  let pending = loadPending(store)
  const keep = (next: Pending) => {
    pending = next
    writeJson(store, KEY, next)
  }
  const of = (id: string) => pending[id] ?? null
  return {
    of,
    remember: (id, reason) => keep({ ...pending, [id]: reason }),
    forget: (id) => {
      if (of(id)) keep(Object.fromEntries(Object.entries(pending).filter(([other]) => other !== id)))
    },
  }
}
