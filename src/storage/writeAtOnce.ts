import type { KeyValueStore } from './store'

function putBack(store: KeyValueStore, key: string, value: string | null): void {
  try {
    if (value === null) store.removeItem(key)
    else store.setItem(key, value)
  } catch (error) {
    console.error(`Falha ao devolver "${key}" ao que era`, error)
  }
}

export function writeAtOnce(store: KeyValueStore | undefined, write: (draft: KeyValueStore) => void): boolean {
  if (!store) return false
  const draft = new Map<string, string>()
  write({
    getItem: (key) => draft.get(key) ?? store.getItem(key),
    setItem: (key, value) => void draft.set(key, value),
    removeItem: (key) => void draft.delete(key),
  })
  const before = new Map([...draft.keys()].map((key) => [key, store.getItem(key)]))
  const written: string[] = []
  try {
    for (const [key, value] of draft) {
      store.setItem(key, value)
      written.push(key)
    }
    return true
  } catch (error) {
    console.error('Falha ao gravar; volta o que havia antes', error)
    for (const key of written) putBack(store, key, before.get(key) ?? null)
    return false
  }
}
