import { useCallback, useEffect, useRef, useState } from 'react'

export function usePersisted<T>(load: () => T, save: (value: T) => unknown): readonly [T, (update: (previous: T) => T) => void] {
  const [value, setValue] = useState(load)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    save(value)
  }, [value, save])

  const update = useCallback((fn: (previous: T) => T) => setValue(fn), [])
  return [value, update] as const
}
