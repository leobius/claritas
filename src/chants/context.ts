import { createContext, useContext, useSyncExternalStore } from 'react'
import type { Clock, TrackPlayer } from './engine'
import type { Failure } from './failure'
import type { Track } from './types'

export interface ChantPlayerApi extends Pick<TrackPlayer, 'play' | 'toggle' | 'pause' | 'stop' | 'skip' | 'at' | 'clock' | 'onClock'> {
  readonly current: Track | null
  readonly playing: boolean
  readonly loading: boolean
  readonly failed: boolean
  readonly failure?: Failure
}

export const ChantPlayerContext = createContext<ChantPlayerApi | null>(null)

export function useChantPlayer(): ChantPlayerApi {
  const api = useContext(ChantPlayerContext)
  if (!api) throw new Error('ChantPlayerContext ausente')
  return api
}

export function usePlayerClock(): Clock {
  const { clock, onClock } = useChantPlayer()
  return useSyncExternalStore(onClock, clock)
}
