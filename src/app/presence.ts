import { Capacitor, registerPlugin } from '@capacitor/core'
import { useEffect } from 'react'

export type Touch = 'conta' | 'dezena' | 'luz'

interface PresencePlugin {
  touch(options: { readonly kind: Touch }): Promise<void>
  keepAwake(options: { readonly on: boolean }): Promise<void>
}

const NAME = 'Presence'
const presence = registerPlugin<PresencePlugin>(NAME)

export const canFeelTouch = () => Capacitor.isPluginAvailable(NAME)

export function feelTouch(kind: Touch): void {
  if (canFeelTouch()) presence.touch({ kind }).catch((error: unknown) => console.error('O toque não respondeu', error))
}

function setAwake(on: boolean): void {
  presence.keepAwake({ on }).catch((error: unknown) => console.error('A tela não ficou acesa', error))
}

export function useKeepAwake(): void {
  useEffect(() => {
    if (!canFeelTouch()) return
    setAwake(true)
    return () => setAwake(false)
  }, [])
}
