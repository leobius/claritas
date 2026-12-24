import type { AmbiencePlan } from './plans'

export const AMBIENCE_VOLUME = 0.4
export const ROOM_VOLUME = 0.4
export const UNDER_VOICE = { canto: 0.2, velas: 0.12 } as const
export const FADE_MS = 700
const TICK_MS = 50

export interface AmbienceAudio {
  src: string
  volume: number
  play: () => Promise<void>
  pause: () => void
  addEventListener: (type: 'ended', listener: () => void) => void
}

export interface AmbienceEngine {
  readonly setPlan: (plan: AmbiencePlan | null) => void
  readonly setEnabled: (enabled: boolean) => void
  readonly setHidden: (hidden: boolean) => void
  readonly setLevel: (level: number) => void
}

export function trackFor(plan: AmbiencePlan | null, current: string | null): string | null {
  if (!plan || plan.silencio) return null
  return plan.agora ?? current ?? plan.fundo[0] ?? null
}

export function trackAfter(plan: AmbiencePlan | null, ended: string | null): string | null {
  if (!plan || plan.silencio || plan.fundo.length === 0) return null
  const position = ended === null ? -1 : plan.fundo.indexOf(ended)
  return plan.fundo[(position + 1) % plan.fundo.length]
}

export function createAmbience(makeAudio: () => AmbienceAudio, fileOf: (slug: string) => string | undefined, startLevel = AMBIENCE_VOLUME): AmbienceEngine {
  let level = startLevel
  let audio: AmbienceAudio | null = null
  let plan: AmbiencePlan | null = null
  let enabled = false
  let hidden = false
  let playing: string | null = null
  let wanted: string | null = null
  let timer: ReturnType<typeof setInterval> | null = null

  const rest = () => {
    if (timer) clearInterval(timer)
    timer = null
  }

  const start = (slug: string) => {
    const file = fileOf(slug)
    if (!audio || !file) return
    audio.src = file
    audio.volume = 0
    playing = slug
    audio.play().catch(() => {
      if (playing !== slug) return
      playing = null
      rest()
    })
  }

  const tick = () => {
    if (!audio) return rest()
    const step = (startLevel * TICK_MS) / FADE_MS
    if (playing !== null && playing === wanted) {
      audio.volume = audio.volume > level ? Math.max(level, audio.volume - step) : Math.min(level, audio.volume + step)
      if (audio.volume === level) rest()
      return
    }
    audio.volume = Math.max(0, audio.volume - step)
    if (playing !== null && audio.volume > 0) return
    audio.pause()
    playing = null
    if (wanted === null) return rest()
    start(wanted)
  }

  const listen = (): AmbienceAudio => {
    const element = makeAudio()
    element.addEventListener('ended', () => {
      wanted = enabled && !hidden ? trackAfter(plan, playing) : null
      playing = null
      follow()
    })
    return element
  }

  const follow = () => {
    if (wanted === playing && playing === null) return
    audio ??= listen()
    if (playing === null && wanted !== null) start(wanted)
    timer ??= setInterval(tick, TICK_MS)
  }

  const choose = () => {
    wanted = enabled && !hidden ? trackFor(plan, playing) : null
    follow()
  }

  return {
    setPlan(next) {
      plan = next
      choose()
    },
    setEnabled(next) {
      enabled = next
      choose()
    },
    setLevel(next) {
      level = next
      if (playing !== null) timer ??= setInterval(tick, TICK_MS)
    },
    setHidden(next) {
      hidden = next
      choose()
    },
  }
}
