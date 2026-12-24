import { useState } from 'react'
import { keepReading, resumeReading, type ReadingKind } from '../storage/readingStops'
import { useApp } from './context'

interface ReadingPlace {
  readonly index: number
  readonly isResumed: boolean
  readonly goTo: (passo: number) => void
  readonly leave: () => void
}

export function useReadingPlace(kind: ReadingKind, id: string, total: number): ReadingPlace {
  const { readingStops, updateReadingStops } = useApp()
  const [start] = useState(() => resumeReading(readingStops, kind, { id, total }, Date.now()))
  const [index, setIndex] = useState(start)
  const [hasMoved, setHasMoved] = useState(false)
  const keep = (passo: number) => updateReadingStops((stops) => keepReading(stops, kind, { id, passo, total }, Date.now()))
  const goTo = (passo: number) => {
    setHasMoved(true)
    setIndex(passo)
    keep(passo)
  }
  return { index, isResumed: start > 0 && !hasMoved, goTo, leave: () => keep(0) }
}
