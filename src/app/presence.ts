import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect } from 'react'

export type Touch = 'conta' | 'dezena' | 'luz'

interface PresencePlugin {
  touch(options: { readonly kind: Touch }): Promise<void>
  keepAwake(options: { readonly on: boolean }): Promise<void>
}

const NAME = 'Presence'
const PAUSE_AWAKE_MS = 180_000
const presence = registerPlugin<PresencePlugin>(NAME)

export const canFeelTouch = () => Capacitor.isPluginAvailable(NAME)

export function feelTouch(kind: Touch): void {
  if (canFeelTouch()) presence.touch({ kind }).catch((error: unknown) => console.error('O toque não respondeu', error))
}

function setAwake(on: boolean): void {
  presence.keepAwake({ on }).catch((error: unknown) => console.error('A tela não ficou acesa', error))
}

export function useKeepAwake(isPraying = true): void {
  useEffect(() => {
    if (!canFeelTouch()) return
    if (isPraying) return setAwake(true)
    const timer = setTimeout(() => setAwake(false), PAUSE_AWAKE_MS)
    return () => clearTimeout(timer)
  }, [isPraying])
  useEffect(() => {
    if (!canFeelTouch()) return
    return () => setAwake(false)
  }, [])
}
