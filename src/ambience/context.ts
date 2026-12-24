import { createContext, useContext, useEffect } from 'react'
import type { AmbiencePlan } from './plans'
import type { Sound } from './sound'

export interface AmbienceApi {
  readonly sound: Sound
  readonly next: () => void
  readonly setPlan: (plan: AmbiencePlan | null) => void
}

export const AmbienceContext = createContext<AmbienceApi | null>(null)

export function useAmbienceApi(): AmbienceApi {
  const api = useContext(AmbienceContext)
  if (!api) throw new Error('AmbienceContext ausente')
  return api
}

export function useAmbience(plan: AmbiencePlan): void {
  const { setPlan } = useAmbienceApi()
  const key = JSON.stringify(plan)
  useEffect(() => {
    setPlan(JSON.parse(key) as AmbiencePlan)
  }, [key, setPlan])
  useEffect(() => () => setPlan(null), [setPlan])
}
