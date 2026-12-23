import { useEffect, useRef, type RefObject } from 'react'

export function useFocusOnOpen<T extends HTMLElement>(isScreen = true): RefObject<T | null> {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (isScreen) ref.current?.focus({ preventScroll: true })
  }, [isScreen])
  return ref
}
