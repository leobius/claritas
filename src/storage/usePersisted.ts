import { useCallback, useEffect, useRef, useState } from 'react'
import { storedChanges, storedReplacements, trackUnsaved } from './changes'

export type Update<T> = (update: (previous: T) => T) => void

/** Estado guardado no aparelho. O terceiro valor diz se a última gravação falhou (armazenamento cheio ou bloqueado). */
export function usePersisted<T>(load: () => T, save: (value: T) => boolean): readonly [T, Update<T>, boolean] {
  const [value, setValue] = useState(load)
  const [saveFailed, setSaveFailed] = useState(false)
  const lastSaved = useRef(value)

  useEffect(() => {
    if (lastSaved.current === value) return
    const isSaved = save(value)
    if (isSaved) {
      lastSaved.current = value
      storedChanges.send()
    }
    setSaveFailed(!isSaved)
  }, [value, save])

  useEffect(() => (saveFailed ? trackUnsaved() : undefined), [saveFailed])

  useEffect(() => {
    if (!saveFailed) return
    const retry = () => {
      if (document.hidden || !save(value)) return
      lastSaved.current = value
      setSaveFailed(false)
      storedChanges.send()
    }
    document.addEventListener('visibilitychange', retry)
    window.addEventListener('focus', retry)
    return () => {
      document.removeEventListener('visibilitychange', retry)
      window.removeEventListener('focus', retry)
    }
  }, [saveFailed, value, save])

  useEffect(
    () =>
      storedReplacements.listen(() => {
        if (lastSaved.current !== value) return
        const kept = load()
        lastSaved.current = kept
        setValue(kept)
      }),
    [value, load],
  )

  const update = useCallback((fn: (previous: T) => T) => setValue(fn), [])
  return [value, update, saveFailed] as const
}
