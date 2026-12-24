import { useCallback, useEffect, useRef, useState } from 'react'

export type Update<T> = (update: (previous: T) => T) => void

/** Estado guardado no aparelho. O terceiro valor diz se a última gravação falhou (armazenamento cheio ou bloqueado). */
export function usePersisted<T>(load: () => T, save: (value: T) => boolean): readonly [T, Update<T>, boolean] {
  const [value, setValue] = useState(load)
  const [saveFailed, setSaveFailed] = useState(false)
  const lastSaved = useRef(value)

  useEffect(() => {
    if (lastSaved.current === value) return
    const isSaved = save(value)
    if (isSaved) lastSaved.current = value
    setSaveFailed(!isSaved)
  }, [value, save])

  const update = useCallback((fn: (previous: T) => T) => setValue(fn), [])
  return [value, update, saveFailed] as const
}
