import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { chantBySlug } from '../chants/catalog'
import { useChantPlayer } from '../chants/context'
import { AmbienceContext, type AmbienceApi } from './context'
import { AMBIENCE_VOLUME, createAmbience, ROOM_VOLUME, UNDER_VOICE } from './engine'
import type { AmbiencePlan } from './plans'
import { nextSound, ROOM_FILE, ROOM_PLAN, type Sound } from './sound'

export function AmbienceProvider({ children }: { readonly children: ReactNode }) {
  const { playing, pause } = useChantPlayer()
  const [chant] = useState(() => createAmbience(() => new Audio(), (slug) => chantBySlug(slug)?.arquivo))
  const [room] = useState(() => createAmbience(() => new Audio(), () => ROOM_FILE, ROOM_VOLUME))
  const [wanted, setWanted] = useState<Sound>('mudo')
  if (playing && wanted !== 'mudo') setWanted('mudo')
  const sound: Sound = playing ? 'mudo' : wanted

  useEffect(() => {
    chant.setEnabled(sound === 'canto')
    room.setEnabled(sound !== 'mudo')
  }, [chant, room, sound])

  useEffect(() => {
    const follow = () => {
      chant.setHidden(document.hidden)
      room.setHidden(document.hidden)
    }
    document.addEventListener('visibilitychange', follow)
    return () => document.removeEventListener('visibilitychange', follow)
  }, [chant, room])

  const next = useCallback(() => {
    if (sound === 'mudo') pause()
    setWanted(nextSound(sound))
  }, [sound, pause])

  const setPlan = useCallback(
    (plan: AmbiencePlan | null) => {
      chant.setPlan(plan)
      room.setPlan(plan && ROOM_PLAN)
    },
    [chant, room],
  )

  const setUnderVoice = useCallback(
    (isUnder: boolean) => {
      chant.setLevel(isUnder ? UNDER_VOICE.canto : AMBIENCE_VOLUME)
      room.setLevel(isUnder ? UNDER_VOICE.velas : ROOM_VOLUME)
    },
    [chant, room],
  )

  const api = useMemo<AmbienceApi>(() => ({ sound, next, setPlan, setUnderVoice }), [sound, next, setPlan, setUnderVoice])
  return <AmbienceContext value={api}>{children}</AmbienceContext>
}
