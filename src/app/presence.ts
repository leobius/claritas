import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core'
import { useEffect } from 'react'
import { createAwake } from './awake'

export type Touch = 'conta' | 'dezena' | 'luz'

interface PresencePlugin {
  touch(options: { readonly kind: Touch }): Promise<void>
  keepAwake(options: { readonly on: boolean }): Promise<void>
  watchCalls(options: { readonly on: boolean; readonly ongoing?: boolean }): Promise<void>
  addListener(event: 'call', listener: () => void): Promise<PluginListenerHandle>
}

const NAME = 'Presence'
const PAUSE_AWAKE_MS = 180_000
const presence = registerPlugin<PresencePlugin>(NAME)

export const canFeelTouch = () => Capacitor.isPluginAvailable(NAME)

export function feelTouch(kind: Touch): void {
  if (canFeelTouch()) presence.touch({ kind }).catch((error: unknown) => console.error('O toque não respondeu', error))
}

const onAndroid = () => canFeelTouch() && Capacitor.getPlatform() === 'android'

export function watchCalls(onCall: () => void, ongoing: boolean): () => void {
  if (!onAndroid()) return () => undefined
  const report = (error: unknown) => console.error('Não deu para notar ligações', error)
  const handle = presence.addListener('call', onCall)
  handle.then(() => presence.watchCalls({ on: true, ongoing })).catch(report)
  return () => {
    presence.watchCalls({ on: false }).catch(report)
    handle.then((listener) => listener.remove()).catch(report)
  }
}

function setAwake(on: boolean): void {
  presence.keepAwake({ on }).catch((error: unknown) => console.error('A tela não ficou acesa', error))
}

const holdAwake = createAwake(setAwake)

export function useKeepAwake(isPraying = true): void {
  useEffect(() => {
    if (!canFeelTouch()) return
    const release = holdAwake()
    if (isPraying) return release
    const timer = setTimeout(release, PAUSE_AWAKE_MS)
    return () => {
      clearTimeout(timer)
      release()
    }
  }, [isPraying])
}
