import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react'
import { ChantPlayerContext, type ChantPlayerApi } from './context'
import { createPlayer } from './engine'
import { connectLockScreen } from './lockScreen'
import type { Track } from './types'

// Os controles na notificação servem para quem sai da tela: no meio de uma oração em tela cheia, a pergunta só atrapalharia.
const isPrayingFullScreen = () => document.documentElement.dataset.tela === 'cheia'

async function askNotificationPermission(): Promise<void> {
  if (isPrayingFullScreen()) return
  const { Capacitor } = await import('@capacitor/core')
  if (Capacitor.getPlatform() !== 'android') return
  const { LocalNotifications } = await import('@capacitor/local-notifications')
  const status = await LocalNotifications.checkPermissions()
  if (status.display === 'prompt' || status.display === 'prompt-with-rationale') await LocalNotifications.requestPermissions()
}

const openPlayer = () => createPlayer({ openAudio: () => new Audio(), isOnline: () => navigator.onLine })

export function ChantPlayerProvider({ children }: { readonly children: ReactNode }) {
  const [player] = useState(openPlayer)
  const { current, status, failure } = useSyncExternalStore(player.onState, player.state)

  useEffect(() => connectLockScreen(player), [player])

  const api = useMemo<ChantPlayerApi>(() => {
    const play = (track: Track) => {
      player.play(track)
      void askNotificationPermission().catch(() => undefined)
    }
    const { toggle, pause, stop, skip, at, clock, onClock } = player
    const playing = status === 'playing' || status === 'loading'
    return { current, playing, loading: status === 'loading', failed: status === 'failed', failure, play, toggle, pause, stop, skip, at, clock, onClock }
  }, [player, current, status, failure])
  return <ChantPlayerContext value={api}>{children}</ChantPlayerContext>
}
