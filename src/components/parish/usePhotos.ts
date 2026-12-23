import { useCallback, useEffect, useRef, useState } from 'react'
import { clearCameraFiles } from '../../parish/cameraFiles'
import { shrinkPhoto } from '../../parish/shrinkPhoto'
import { addPhoto, listPhotos, removePhoto } from '../../storage/photos'

export interface Photo {
  readonly id: number
  readonly url: string
  readonly em: string
}

export interface Photos {
  readonly items: readonly Photo[]
  readonly failed: boolean
  readonly add: (files: readonly File[]) => Promise<void>
  readonly remove: (id: number) => Promise<void>
}

export function usePhotos(): Photos {
  const [items, setItems] = useState<readonly Photo[]>([])
  const [failed, setFailed] = useState(false)
  const urls = useRef<readonly string[]>([])

  const reload = useCallback(async () => {
    const stored = await listPhotos()
    const next = stored.map(({ id, foto, em }) => ({ id, em, url: URL.createObjectURL(foto) })).reverse()
    urls.current.forEach((url) => URL.revokeObjectURL(url))
    urls.current = next.map(({ url }) => url)
    setItems(next)
  }, [])

  const attempt = useCallback(
    async (work: () => Promise<void>) => {
      setFailed(false)
      try {
        await work()
      } catch (error) {
        console.error('Falha nas fotos da paróquia', error)
        setFailed(true)
      }
      await reload().catch((error: unknown) => console.error('Falha ao ler as fotos', error))
    },
    [reload],
  )

  useEffect(() => {
    void reload().catch((error: unknown) => console.error('Falha ao ler as fotos', error))
    return () => urls.current.forEach((url) => URL.revokeObjectURL(url))
  }, [reload])

  const add = useCallback(
    (files: readonly File[]) =>
      attempt(async () => {
        try {
          for (const file of files) await addPhoto(await shrinkPhoto(file))
        } finally {
          await clearCameraFiles()
        }
      }),
    [attempt],
  )
  const remove = useCallback((id: number) => attempt(() => removePhoto(id)), [attempt])
  return { items, failed, add, remove }
}
