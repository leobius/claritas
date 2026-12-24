import { lineTime, type Line, type Pace } from './script'
import { HALF_BREATH_MS, isSpokenLine, PRAYER_BREATH_MS, VOICE_RATE, type VoiceClip, type VoiceMode } from './voice'

export { VOICES, type VoiceClip, type VoiceMode } from './voice'

export interface ReaderAudio {
  src: string
  currentTime: number
  playbackRate: number
  readonly paused: boolean
  readonly ended: boolean
  play: () => Promise<void>
  pause: () => void
  removeAttribute: (name: 'src') => void
  load: () => void
}

interface Options {
  readonly lines: readonly Line[]
  readonly start?: number
  readonly clipOf: (id: string) => VoiceClip | undefined
  readonly makeAudio: () => ReaderAudio
  readonly onLine: (index: number) => void
  readonly onEnd: () => void
  readonly onInterrupted: () => void
}

export interface Reader {
  readonly play: () => void
  readonly pause: () => void
  readonly stop: () => void
  readonly release: () => void
  readonly goTo: (index: number) => void
  readonly setPace: (pace: Pace) => void
  readonly setVoice: (voice: VoiceMode) => void
}

const LISTEN_MS = 80
const LIGHT_AHEAD_MS = 260

export function clipStart(lines: readonly Line[], index: number): number {
  const { passo, clipe } = lines[index]
  let first = index
  while (first > 0 && lines[first - 1].passo === passo && lines[first - 1].clipe === clipe) first -= 1
  return first
}

export function createReader({ lines, start = 0, clipOf, makeAudio, onLine, onEnd, onInterrupted }: Options): Reader {
  let index = start
  let playing = false
  let pace: Pace = 'normal'
  let voice: VoiceMode = 'sem'
  let audio: ReaderAudio | null = null
  let timer: ReturnType<typeof setTimeout> | undefined
  let run = 0
  let silentStep = -1

  const later = (action: () => void, ms: number) => {
    clearTimeout(timer)
    timer = setTimeout(action, ms)
  }

  const clipAt = (at: number): VoiceClip | undefined => {
    const { clipe, passo } = lines[at]
    return isSpokenLine(lines[at], voice) && clipe && passo !== silentStep ? clipOf(clipe) : undefined
  }

  const enter = (next: number) => {
    if (next >= lines.length) {
      playing = false
      audio?.pause()
      return onEnd()
    }
    index = next
    onLine(index)
    follow()
  }

  const listen = (clip: VoiceClip, first: number) => {
    if (!audio) return
    const isOver = audio.ended || audio.currentTime >= clip.dura - LISTEN_MS / 1000
    if (audio.paused && !isOver) {
      release()
      return onInterrupted()
    }
    const next = index + 1
    const mark = lines[next]?.clipe === lines[index].clipe && lines[next].passo === lines[index].passo ? clip.marcas[next - first] : undefined
    if (mark !== undefined && (isOver || audio.currentTime >= mark - LIGHT_AHEAD_MS / 1000)) {
      index = next
      onLine(index)
    } else if (mark === undefined && isOver) {
      return later(() => enter(next), lines[next]?.passo === lines[index].passo ? HALF_BREATH_MS : PRAYER_BREATH_MS)
    }
    later(() => listen(clip, first), LISTEN_MS)
  }

  const speak = (clip: VoiceClip) => {
    const mine = ++run
    const first = clipStart(lines, index)
    audio ??= makeAudio()
    audio.src = clip.arquivo
    audio.currentTime = clip.marcas[index - first] ?? 0
    audio.playbackRate = VOICE_RATE[pace]
    audio.play().then(
      () => mine === run && playing && listen(clip, first),
      () => {
        if (mine !== run) return
        silentStep = lines[index].passo
        follow()
      },
    )
  }

  function follow() {
    clearTimeout(timer)
    if (!playing) return
    const clip = clipAt(index)
    run += 1
    audio?.pause()
    if (clip) return later(() => speak(clip), LIGHT_AHEAD_MS)
    later(() => enter(index + 1), lineTime(lines[index], pace))
  }

  function release() {
    audio?.pause()
    audio?.removeAttribute('src')
    audio?.load()
    audio = null
  }

  const hush = () => {
    playing = false
    run += 1
    clearTimeout(timer)
    audio?.pause()
  }

  return {
    play() {
      if (playing) return
      playing = true
      follow()
    },
    pause: hush,
    stop: hush,
    release() {
      hush()
      release()
    },
    goTo(next) {
      if (next < 0 || next >= lines.length) return
      run += 1
      silentStep = -1
      audio?.pause()
      enter(next)
    },
    setPace(next) {
      pace = next
      if (audio) audio.playbackRate = VOICE_RATE[pace]
    },
    setVoice(next) {
      if (voice === next) return
      voice = next
      silentStep = -1
      follow()
    },
  }
}
