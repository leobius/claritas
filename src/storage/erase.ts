import { PREFIX } from './store'

type ErasableStorage = Pick<Storage, 'length' | 'key' | 'removeItem'>

function deviceStorage(): ErasableStorage | undefined {
  try {
    return localStorage
  } catch {
    return undefined
  }
}

export function eraseEverything(storage: ErasableStorage | undefined = deviceStorage()): boolean {
  if (!storage) return false
  try {
    const names = Array.from({ length: storage.length }, (_, index) => storage.key(index))
    for (const name of names) if (name?.startsWith(PREFIX)) storage.removeItem(name)
    return true
  } catch (error) {
    console.error('Falha ao apagar os dados', error)
    return false
  }
}
