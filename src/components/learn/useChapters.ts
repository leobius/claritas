import { useCallback, useState } from 'react'
import { chapterAt, type Choreography } from '../../animations/choreography'

interface Seek {
  readonly time: number | undefined
  readonly token: number
}

export interface Chapters {
  readonly index: number
  readonly seek: Seek
  readonly go: (target: number) => void
  readonly onLoad: (choreography: Choreography) => void
  readonly onProgress: (seconds: number) => void
}

export function useChapters(count: number): Chapters {
  const [index, setIndex] = useState(0)
  const [seek, setSeek] = useState<Seek>({ time: undefined, token: 0 })
  const [timeline, setTimeline] = useState<Pick<Choreography, 'chapters' | 'duration'> | null>(null)

  const jump = (chapters: readonly number[] | undefined, target: number) => {
    const time = chapters?.[target]
    if (time !== undefined) setSeek((current) => ({ time, token: current.token + 1 }))
  }

  const go = (next: number) => {
    const target = (next + count) % count
    setIndex(target)
    jump(timeline?.chapters, target)
  }

  const onLoad = (loaded: Choreography) => {
    setTimeline(loaded)
    if (index > 0) jump(loaded.chapters, index)
  }

  const onProgress = useCallback(
    (seconds: number) => {
      if (timeline?.chapters) setIndex(chapterAt(timeline.chapters, timeline.duration, seconds))
    },
    [timeline],
  )

  return { index, seek, go, onLoad, onProgress }
}
