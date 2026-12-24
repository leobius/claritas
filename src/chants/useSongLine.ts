import { useEffect, useState } from 'react'
import { lineAt } from './carols'
import { useChantPlayer } from './context'

const FOLLOW_MS = 150

export function useSongLine(slug: string, starts: readonly number[]): number {
  const { current, playing, at } = useChantPlayer()
  const isMine = current?.slug === slug
  const [line, setLine] = useState(-1)
  useEffect(() => {
    if (!isMine || !playing) return
    const timer = setInterval(() => setLine(lineAt(starts, at())), FOLLOW_MS)
    return () => clearInterval(timer)
  }, [isMine, playing, starts, at])
  return isMine ? line : -1
}
