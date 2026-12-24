import type { Loop } from './engine'

const RATE = 16_000
const CLOSING_S = 0.8
const CLOSED_AFTER_MS = 1000

export interface Track {
  readonly file: string
  readonly startS: number
  readonly endS: number
}

const report = (error: unknown) => console.error('O som de fundo falhou', error)

async function dataOf(file: string): Promise<ArrayBuffer> {
  const answer = await fetch(file)
  if (!answer.ok) throw new Error(`${file}: ${answer.status}`)
  return answer.arrayBuffer()
}

function createFader(context: AudioContext) {
  const output = context.createGain()
  output.gain.value = 0
  output.connect(context.destination)
  let timer: ReturnType<typeof setTimeout> | undefined

  const rest = () => {
    if (context.state === 'running') context.suspend().catch(report)
  }
  const fadeTo = (volume: number, seconds: number) => {
    clearTimeout(timer)
    const now = context.currentTime
    output.gain.cancelScheduledValues(now)
    output.gain.setValueAtTime(output.gain.value, now)
    output.gain.linearRampToValueAtTime(volume, now + seconds)
    if (volume > 0) context.resume().catch(report)
    else timer = setTimeout(rest, seconds * 1000)
  }
  return { output, fadeTo }
}

function repeat(context: AudioContext, buffer: AudioBuffer, { startS, endS }: Track, output: AudioNode): void {
  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = true
  source.loopStart = startS
  source.loopEnd = endS
  source.connect(output)
  source.start(0, startS)
}

export function openLoop(track: Track, onFail: () => void): Loop {
  const context = new AudioContext({ sampleRate: RATE, latencyHint: 'playback' })
  const { output, fadeTo } = createFader(context)
  let wanted = { volume: 0, seconds: 0 }
  let state: 'carregando' | 'tocando' | 'fechado' = 'carregando'

  const load = async () => {
    try {
      const buffer = await context.decodeAudioData(await dataOf(track.file))
      if (state === 'fechado') return
      repeat(context, buffer, track, output)
      state = 'tocando'
      fadeTo(wanted.volume, wanted.seconds)
    } catch (error) {
      if (state === 'fechado') return
      report(error)
      onFail()
    }
  }
  void load()

  return {
    fadeTo(volume, seconds) {
      wanted = { volume, seconds }
      if (state === 'tocando') fadeTo(volume, seconds)
    },
    close() {
      if (state === 'tocando') fadeTo(0, CLOSING_S)
      state = 'fechado'
      setTimeout(() => context.close().catch(report), CLOSED_AFTER_MS)
    },
  }
}
