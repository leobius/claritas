export interface StoredPhoto {
  readonly id: number
  readonly foto: Blob
  readonly em: string
}

const DATABASE = 'claritas-fotos'
const STORE = 'paroquia'
const VERSION = 1

function settle<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Falha no armazenamento de fotos'))
  })
}

function openDatabase(): Promise<IDBDatabase> {
  const request = indexedDB.open(DATABASE, VERSION)
  request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true })
  return settle(request)
}

async function inStore<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openDatabase()
  try {
    const transaction = database.transaction(STORE, mode)
    const finished = new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve()
      transaction.onabort = () => reject(transaction.error ?? new Error('Gravação de foto interrompida'))
    })
    const [result] = await Promise.all([settle(work(transaction.objectStore(STORE))), finished])
    return result
  } finally {
    database.close()
  }
}

export function listPhotos(): Promise<readonly StoredPhoto[]> {
  return inStore('readonly', (store) => store.getAll() as IDBRequest<StoredPhoto[]>)
}

export async function addPhoto(foto: Blob, now: Date = new Date()): Promise<number> {
  return Number(await inStore('readwrite', (store) => store.add({ foto, em: now.toISOString() })))
}

export async function removePhoto(id: number): Promise<void> {
  await inStore('readwrite', (store) => store.delete(id))
}

export async function erasePhotos(): Promise<boolean> {
  try {
    await inStore('readwrite', (store) => store.clear())
    return true
  } catch (error) {
    console.error('Falha ao apagar as fotos', error)
    return false
  }
}
