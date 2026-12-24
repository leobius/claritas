import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useChantPlayer } from '../chants/context'
import { AmbienceContext, type AmbienceApi } from './context'
import { createAmbience } from './engine'
import { openLoop } from './loop'
import { BACKGROUND, nextSound, type Sound } from './sound'

export function AmbienceProvider({ children }: { readonly children: ReactNode }) {
  const { playing, pause } = useChantPlayer()
  const [wanted, setWanted] = useState<Sound>('mudo')
  const [engine] = useState(() => createAmbience(() => openLoop(BACKGROUND, () => setWanted('mudo'))))
  if (playing && wanted !== 'mudo') setWanted('mudo')
  const sound: Sound = playing ? 'mudo' : wanted

  useEffect(() => engine.setEnabled(sound !== 'mudo'), [engine, sound])

  useEffect(() => {
    const follow = () => engine.setHidden(document.hidden)
    document.addEventListener('visibilitychange', follow)
    return () => document.removeEventListener('visibilitychange', follow)
  }, [engine])

  const next = useCallback(() => {
    if (sound === 'mudo') pause()
    setWanted(nextSound(sound))
  }, [sound, pause])

  const api = useMemo<AmbienceApi>(() => ({ sound, next, setPlan: engine.setPlan, setUnderVoice: engine.setUnderVoice }), [sound, next, engine])
  return <AmbienceContext value={api}>{children}</AmbienceContext>
}
