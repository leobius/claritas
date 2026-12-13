import { useCallback, useEffect, useRef, useState } from 'react'

/** Estado guardado no aparelho. O terceiro valor diz se a última gravação falhou (armazenamento cheio ou bloqueado). */
export function usePersisted<T>(load: () => T, save: (value: T) => boolean): readonly [T, (update: (previous: T) => T) => void, boolean] {
  const [value, setValue] = useState(load)
  const [saveFailed, setSaveFailed] = useState(false)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setSaveFailed(!save(value))
  }, [value, save])

  const update = useCallback((fn: (previous: T) => T) => setValue(fn), [])
  return [value, update, saveFailed] as const
}
