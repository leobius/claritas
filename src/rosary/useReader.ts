import { useCallback, useEffect, useRef, useState } from 'react'
import { watchCalls } from '../app/presence'
import { createReader, type VoiceMode } from './reader'
import type { Line, Pace } from './script'
import { VOICE_CLIPS } from './voiceClips'

const LEAD_MS = 900

interface Options {
  readonly lines: readonly Line[]
  readonly startStep: number
  readonly pace: Pace
  readonly voice: VoiceMode
  readonly onStep?: (step: number) => void
  readonly waits?: boolean
}

export interface ReaderState {
  readonly current: number
  readonly step: number
  readonly playing: boolean
  readonly ended: boolean
  readonly leaps: number
  readonly toggle: () => void
  readonly pause: () => void
  readonly goToLine: (index: number) => void
  readonly goToStep: (step: number) => void
}

function firstLineOf(lines: readonly Line[], step: number): number {
  return Math.max(0, lines.findIndex((line) => line.passo === step))
}

export function useReader({ lines, startStep, pace, voice, onStep, waits = false }: Options): ReaderState {
  const [current, setCurrent] = useState(() => firstLineOf(lines, startStep))
  const [playing, setPlaying] = useState(!waits)
  const [ended, setEnded] = useState(false)
  const [cut, setCut] = useState(false)
  const [leaps, setLeaps] = useState(0)
  const [reader] = useState(() =>
    createReader({
      lines,
      start: firstLineOf(lines, startStep),
      clipOf: (id) => VOICE_CLIPS[id],
      makeAudio: () => new Audio(),
      onLine: setCurrent,
      onEnd: () => {
        setEnded(true)
        setPlaying(false)
      },
      onInterrupted: () => {
        setCut(true)
        setPlaying(false)
      },
    }),
  )
  const step = lines[current].passo
  const told = useRef(step)
  const isChosen = useRef(false)

  useEffect(() => reader.setPace(pace), [reader, pace])
  useEffect(() => reader.setVoice(voice), [reader, voice])

  useEffect(() => {
    if (!playing) return reader.pause()
    const timer = setTimeout(reader.play, waits ? 0 : LEAD_MS)
    return () => {
      clearTimeout(timer)
      reader.pause()
    }
  }, [reader, playing, waits])

  useEffect(() => {
    const rest = () => {
      if (!document.hidden || !playing) return
      setCut(true)
      setPlaying(false)
    }
    document.addEventListener('visibilitychange', rest)
    return () => document.removeEventListener('visibilitychange', rest)
  }, [playing])

  useEffect(() => {
    if (!playing || voice === 'sem') return
    return watchCalls(() => {
      reader.release()
      setCut(true)
      setPlaying(false)
    }, !isChosen.current)
  }, [reader, playing, voice])

  useEffect(() => {
    if (told.current === step) return
    told.current = step
    onStep?.(step)
  }, [step, onStep])

  const leap = useCallback(
    (index: number) => {
      setEnded(false)
      setCut(false)
      setLeaps((count) => count + 1)
      reader.goTo(index)
    },
    [reader],
  )
  const goToLine = useCallback(
    (index: number) => {
      leap(index)
      isChosen.current = true
      setPlaying(true)
    },
    [leap],
  )
  const goToStep = (next: number) => leap(firstLineOf(lines, next))
  const toggle = () => {
    if (ended) return
    if (!playing && cut) goToStep(step)
    isChosen.current = true
    setPlaying(!playing)
  }
  const pause = useCallback(() => setPlaying(false), [])
  return { current, step, playing, ended, leaps, toggle, pause, goToLine, goToStep }
}
