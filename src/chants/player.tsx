import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { takeTurn } from '../voice/oneAtATime'
import { GREGORIAN } from './carols'
import { ChantPlayerContext, type ChantPlayerApi } from './context'
import type { Chant } from './types'

type Session = typeof import('@capgo/capacitor-media-session').MediaSession

let session: Promise<{ readonly plugin: Session } | null> | null = null

function mediaSession(): Promise<{ readonly plugin: Session } | null> {
  session ??= import('@capgo/capacitor-media-session').then((m) => ({ plugin: m.MediaSession })).catch(() => null)
  return session
}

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

function report(task: (s: Session) => Promise<void>): void {
  void mediaSession()
    .then((holder) => (holder ? task(holder.plugin) : undefined))
    .catch(() => undefined)
}

export function ChantPlayerProvider({ children }: { readonly children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [current, setCurrent] = useState<Chant | null>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  // Pausar antes de o áudio começar rejeita o play() com AbortError: não é falha.
  const onPlayError = useCallback((error: unknown) => {
    if (error instanceof DOMException && error.name === 'AbortError') return
    setFailed(true)
  }, [])

  const audio = useCallback((): HTMLAudioElement => {
    if (!audioRef.current) {
      const element = new Audio()
      element.preload = 'none'
      element.addEventListener('play', () => setPlaying(true))
      element.addEventListener('pause', () => setPlaying(false))
      element.addEventListener('ended', () => setPlaying(false))
      element.addEventListener('error', () => {
        setFailed(true)
        setPlaying(false)
      })
      audioRef.current = element
    }
    return audioRef.current
  }, [])

  const stop = useCallback(() => {
    const element = audioRef.current
    if (element) {
      element.pause()
      element.removeAttribute('src')
      element.load()
    }
    setCurrent(null)
    report((s) => s.setPlaybackState({ playbackState: 'none' }))
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setPlaying(false)
  }, [])

  const play = useCallback(
    (chant: Chant) => {
      takeTurn(pause)
      const element = audio()
      setFailed(false)
      if (!element.src.endsWith(chant.arquivo)) element.src = chant.arquivo
      setCurrent(chant)
      element.play().catch(onPlayError)
      void askNotificationPermission().catch(() => undefined)
      report((s) => s.setMetadata({ title: chant.titulo, artist: chant.interprete, album: `Claritas · ${chant.genero ?? GREGORIAN}` }))
    },
    [audio, onPlayError, pause],
  )

  const toggle = useCallback(() => {
    const element = audioRef.current
    if (!element || !current) return
    if (!element.paused) return element.pause()
    takeTurn(pause)
    element.play().catch(onPlayError)
  }, [current, onPlayError, pause])

  const at = useCallback(() => audioRef.current?.currentTime ?? 0, [])

  useEffect(() => {
    if (!current) return
    report((s) => s.setPlaybackState({ playbackState: playing ? 'playing' : 'paused' }))
  }, [current, playing])

  useEffect(() => {
    report(async (s) => {
      await s.setActionHandler({ action: 'play' }, () => void audioRef.current?.play().catch(() => undefined))
      await s.setActionHandler({ action: 'pause' }, () => audioRef.current?.pause())
      await s.setActionHandler({ action: 'stop' }, () => stop())
    })
  }, [stop])

  const api = useMemo<ChantPlayerApi>(() => ({ current, playing, failed, play, toggle, pause, stop, at }), [current, playing, failed, play, toggle, pause, stop, at])
  return <ChantPlayerContext value={api}>{children}</ChantPlayerContext>
}
