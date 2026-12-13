import { useEffect, useState } from 'react'

const REFRESH_MS = 60_000

/** Relê um valor do relógio (o dia, a hora) a cada minuto e quando o app volta ao primeiro plano. */
export function useClockValue<T extends string | number>(read: () => T): T {
  const [value, setValue] = useState(read)

  useEffect(() => {
    const refresh = () => setValue(read())
    const timer = window.setInterval(refresh, REFRESH_MS)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [read])

  return value
}
