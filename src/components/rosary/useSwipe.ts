import { useRef, type TouchEvent } from 'react'

const FAR_PX = 44

interface Options {
  readonly onLeft?: () => void
  readonly onRight?: () => void
}

export function useSwipe({ onLeft, onRight }: Options) {
  const start = useRef<{ readonly x: number; readonly y: number } | null>(null)
  return {
    onTouchStart: ({ touches }: TouchEvent) => {
      const touch = touches[0]
      start.current = { x: touch.clientX, y: touch.clientY }
    },
    onTouchEnd: ({ changedTouches }: TouchEvent) => {
      const touch = changedTouches[0]
      const from = start.current
      start.current = null
      if (!from) return
      const x = touch.clientX - from.x
      if (Math.abs(x) < FAR_PX || Math.abs(x) < Math.abs(touch.clientY - from.y)) return
      if (x < 0) onLeft?.()
      else onRight?.()
    },
  }
}
