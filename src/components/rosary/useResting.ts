import { useEffect, useState } from 'react'

const REST_MS = 6000

export function useResting(isPraying: boolean): { readonly resting: boolean; readonly wake: () => void } {
  const [touches, setTouches] = useState(0)
  const [restedAt, setRestedAt] = useState(-1)
  useEffect(() => {
    if (!isPraying) return
    const timer = setTimeout(() => setRestedAt(touches), REST_MS)
    return () => clearTimeout(timer)
  }, [isPraying, touches])
  return { resting: isPraying && restedAt === touches, wake: () => setTouches((count) => count + 1) }
}
