import { useEffect, useEffectEvent, useRef } from 'react'

export function useArrival(onArrive: () => void): void {
  const hasArrived = useRef(false)
  const arrive = useEffectEvent(onArrive)
  useEffect(() => {
    if (hasArrived.current) return
    hasArrived.current = true
    arrive()
  }, [])
}
