import { createContext, useContext } from 'react'
import type { Chant } from './types'

export interface ChantPlayerApi {
  readonly current: Chant | null
  readonly playing: boolean
  readonly failed: boolean
  readonly play: (chant: Chant) => void
  readonly toggle: () => void
  readonly pause: () => void
  readonly stop: () => void
  readonly at: () => number
}

export const ChantPlayerContext = createContext<ChantPlayerApi | null>(null)

export function useChantPlayer(): ChantPlayerApi {
  const api = useContext(ChantPlayerContext)
  if (!api) throw new Error('ChantPlayerContext ausente')
  return api
}

