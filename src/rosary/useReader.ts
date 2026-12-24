import { useCallback, useEffect, useRef, useState } from 'react'
import { createReader, type VoiceMode } from './reader'
import type { Line, Pace } from './script'
import { VOICE_CLIPS } from './voiceClips'

const LEAD_MS = 900

interface Options {
  readonly lines: readonly Line[]
  readonly startStep: number
  readonly pace: Pace
  readonly voice: VoiceMode
  readonly onStep: (step: number) => void
}

export interface ReaderState {
  readonly current: number
  readonly step: number
  readonly playing: boolean
  readonly ended: boolean
  readonly toggle: () => void
  readonly goToLine: (index: number) => void
  readonly goToStep: (step: number) => void
}

function firstLineOf(lines: readonly Line[], step: number): number {
  return Math.max(0, lines.findIndex((line) => line.passo === step))
}

export function useReader({ lines, startStep, pace, voice, onStep }: Options): ReaderState {
  const [current, setCurrent] = useState(() => firstLineOf(lines, startStep))
  const [playing, setPlaying] = useState(true)
  const [ended, setEnded] = useState(false)
  const [cut, setCut] = useState(false)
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

  useEffect(() => reader.setPace(pace), [reader, pace])
  useEffect(() => reader.setVoice(voice), [reader, voice])

  useEffect(() => {
    if (!playing) return reader.pause()
    const timer = setTimeout(reader.play, LEAD_MS)
    return () => {
      clearTimeout(timer)
      reader.pause()
    }
  }, [reader, playing])

  useEffect(() => {
    const rest = () => {
      if (!document.hidden || voice !== 'sem') return
      setCut(true)
      setPlaying(false)
    }
    document.addEventListener('visibilitychange', rest)
    return () => document.removeEventListener('visibilitychange', rest)
  }, [voice])

  useEffect(() => {
    if (told.current === step) return
    told.current = step
    onStep(step)
  }, [step, onStep])

  const goToLine = useCallback(
    (index: number) => {
      setEnded(false)
      reader.goTo(index)
    },
    [reader],
  )
  const goToStep = useCallback((next: number) => goToLine(firstLineOf(lines, next)), [goToLine, lines])
  const toggle = () => {
    if (!playing && cut) goToStep(step)
    setCut(false)
    setPlaying(!playing)
  }
  return { current, step, playing, ended, toggle, goToLine, goToStep }
}
