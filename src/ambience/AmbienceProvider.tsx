import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { chantBySlug } from '../chants/catalog'
import { useChantPlayer } from '../chants/context'
import { AmbienceContext, type AmbienceApi } from './context'
import { createAmbience } from './engine'

export function AmbienceProvider({ children }: { readonly children: ReactNode }) {
  const { playing, pause } = useChantPlayer()
  const [engine] = useState(() => createAmbience(() => new Audio(), (slug) => chantBySlug(slug)?.arquivo))
  const [wantsSound, setWantsSound] = useState(false)
  if (playing && wantsSound) setWantsSound(false)
  const enabled = wantsSound && !playing

  useEffect(() => engine.setEnabled(enabled), [engine, enabled])

  useEffect(() => {
    const follow = () => engine.setHidden(document.hidden)
    document.addEventListener('visibilitychange', follow)
    return () => document.removeEventListener('visibilitychange', follow)
  }, [engine])

  const toggle = useCallback(() => {
    if (!enabled) pause()
    setWantsSound(!enabled)
  }, [enabled, pause])

  const api = useMemo<AmbienceApi>(() => ({ enabled, toggle, setPlan: engine.setPlan }), [enabled, toggle, engine])
  return <AmbienceContext value={api}>{children}</AmbienceContext>
}
