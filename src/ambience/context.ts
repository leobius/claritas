import { createContext, useContext, useEffect } from 'react'
import { PRAYER_PLAN, type AmbiencePlan } from './plans'
import type { Sound } from './sound'

export interface AmbienceApi {
  readonly sound: Sound
  readonly next: () => void
  readonly setPlan: (plan: AmbiencePlan | null) => void
  readonly setUnderVoice: (isUnder: boolean) => void
}

export const AmbienceContext = createContext<AmbienceApi | null>(null)

export function useAmbienceApi(): AmbienceApi {
  const api = useContext(AmbienceContext)
  if (!api) throw new Error('AmbienceContext ausente')
  return api
}

export function useAmbience({ silencio }: AmbiencePlan = PRAYER_PLAN, hasVoice = false): void {
  const { setPlan, setUnderVoice } = useAmbienceApi()
  useEffect(() => {
    setPlan({ silencio })
  }, [silencio, setPlan])
  useEffect(() => () => setPlan(null), [setPlan])
  useEffect(() => {
    setUnderVoice(hasVoice)
    return () => setUnderVoice(false)
  }, [hasVoice, setUnderVoice])
}
