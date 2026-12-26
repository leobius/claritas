export type DeckEvent = 'playing' | 'waiting' | 'pause' | 'ended' | 'error' | 'time' | 'jump'

export interface Deck {
  readonly load: (source: string, from: number) => void
  readonly start: () => Promise<void>
  readonly pause: () => void
  readonly eject: () => void
  readonly seek: (seconds: number) => void
  readonly at: () => number
  readonly length: () => number
  readonly isPaused: () => boolean
  readonly isReady: () => boolean
  readonly isBroken: () => boolean
}

const EVENTS: Readonly<Record<string, DeckEvent>> = {
  playing: 'playing',
  waiting: 'waiting',
  pause: 'pause',
  ended: 'ended',
  error: 'error',
  timeupdate: 'time',
  seeked: 'jump',
  durationchange: 'jump',
}

const HAVE_FUTURE_DATA = 3

export function createDeck(openAudio: () => HTMLAudioElement, hear: (event: DeckEvent) => void): Deck {
  let opened: HTMLAudioElement | null = null

  const audio = (): HTMLAudioElement => {
    if (opened) return opened
    const element = openAudio()
    element.preload = 'none'
    Object.entries(EVENTS).forEach(([name, event]) => element.addEventListener(name, () => hear(event)))
    opened = element
    return element
  }

  return {
    load: (source, from) => {
      const element = audio()
      element.src = source
      if (from > 0) element.currentTime = from
    },
    start: () => audio().play(),
    pause: () => opened?.pause(),
    eject: () => {
      if (!opened) return
      opened.pause()
      opened.removeAttribute('src')
      opened.load()
    },
    seek: (seconds) => {
      if (opened) opened.currentTime = seconds
    },
    at: () => opened?.currentTime ?? 0,
    length: () => opened?.duration ?? Number.NaN,
    isPaused: () => opened?.paused ?? true,
    isReady: () => (opened?.readyState ?? 0) >= HAVE_FUTURE_DATA,
    isBroken: () => Boolean(opened?.error),
  }
}
