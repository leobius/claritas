import { browserStore, type KeyValueStore } from '../storage/store'
import { CloudError } from './errors'

const PREFIX = 'simulada:'

export interface SimulatedStore {
  readonly read: <T>(key: string, fallback: T) => T
  readonly write: (key: string, value: unknown) => void
}

export function simulatedStore(store: KeyValueStore | undefined = browserStore()): SimulatedStore {
  return {
    read: <T>(key: string, fallback: T): T => {
      const raw = store?.getItem(PREFIX + key)
      return raw ? (JSON.parse(raw) as T) : fallback
    },
    write: (key, value) => store?.setItem(PREFIX + key, JSON.stringify(value)),
  }
}

const DELAY_MS = 120

export async function network(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new CloudError('sem-rede')
}
