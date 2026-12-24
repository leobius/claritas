import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createReader, type ReaderAudio, type VoiceClip } from './reader'
import type { Line } from './script'

const line = (texto: string, passo: number, extra: Partial<Line> = {}): Line => ({ texto, passo, tipo: 'oracao', parte: 'juntos', ...extra })
const LINES: readonly Line[] = [
  line('Ave Maria,', 0, { parte: 'puxa', clipe: 'a' }),
  line('o Senhor é convosco;', 0, { parte: 'puxa', clipe: 'a' }),
  line('Santa Maria,', 0, { parte: 'responde', clipe: 'b' }),
  line('Ave Maria,', 1, { parte: 'puxa', clipe: 'a' }),
  line('o Senhor é convosco;', 1, { parte: 'puxa', clipe: 'a' }),
  line('Santa Maria,', 1, { parte: 'responde', clipe: 'b' }),
]
const CLIPS: Readonly<Record<string, VoiceClip>> = { a: { arquivo: '/a.ogg', marcas: [0, 1], dura: 2 }, b: { arquivo: '/b.ogg', marcas: [0], dura: 1 } }

function fakeAudio(works = true) {
  const audio = {
    src: '',
    currentTime: 0,
    playbackRate: 1,
    playing: false,
    ended: false,
    works,
    get paused() {
      return !audio.playing
    },
    play: () => {
      if (!audio.works) return Promise.reject(new Error('sem som'))
      audio.ended = false
      audio.playing = true
      return Promise.resolve()
    },
    pause: () => {
      audio.playing = false
    },
    removeAttribute: () => {
      audio.src = ''
    },
    load: () => undefined,
  }
  return audio
}

function setup(works = true) {
  const audio = fakeAudio(works)
  const seen: number[] = []
  const onEnd = vi.fn()
  const onInterrupted = vi.fn()
  const reader = createReader({ lines: LINES, clipOf: (id) => CLIPS[id], makeAudio: () => audio as ReaderAudio, onLine: (index) => seen.push(index), onEnd, onInterrupted })
  const pass = async (ms: number) => {
    for (let spent = 0; spent < ms; spent += 50) {
      if (audio.playing) audio.currentTime += 0.05 * audio.playbackRate
      await vi.advanceTimersByTimeAsync(50)
    }
  }
  return { audio, seen, onEnd, onInterrupted, reader, pass }
}

describe('leitura que corre sozinha', () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())

  it('sem voz, passa de linha em linha no ritmo e avisa no fim', async () => {
    const { seen, onEnd, reader, pass } = setup()
    reader.play()
    await pass(30_000)
    expect(seen).toEqual([1, 2, 3, 4, 5])
    expect(onEnd).toHaveBeenCalledTimes(1)
  })

  it('para onde está e continua dali', async () => {
    const { seen, reader, pass } = setup()
    reader.play()
    await pass(1500)
    reader.pause()
    const stopped = [...seen]
    await pass(20_000)
    expect(seen).toEqual(stopped)
    reader.play()
    await pass(2500)
    expect(seen.length).toBeGreaterThan(stopped.length)
  })

  it('vai direto para a linha tocada', () => {
    const { seen, reader } = setup()
    reader.goTo(4)
    expect(seen).toEqual([4])
    reader.goTo(99)
    expect(seen).toEqual([4])
  })

  it('com a voz, a linha acompanha as marcas do áudio', async () => {
    const { audio, seen, reader, pass } = setup()
    reader.setVoice('junto')
    reader.play()
    await pass(500)
    expect(audio.src).toBe('/a.ogg')
    expect(seen).toEqual([])
    await pass(800)
    expect(seen).toEqual([1])
    await pass(1800)
    expect(audio.src).toBe('/b.ogg')
    expect(seen).toEqual([1, 2])
  })

  it('quando a voz só puxa, cala na resposta e espera a pessoa rezar', async () => {
    const { audio, seen, reader, pass } = setup()
    reader.setVoice('puxa')
    reader.play()
    await pass(2900)
    expect(seen).toEqual([1, 2])
    expect(audio.playing).toBe(false)
    await pass(1300)
    expect(seen).toEqual([1, 2, 3])
    expect(audio.playing).toBe(true)
  })

  it('se o áudio falhar, a leitura segue pelo ritmo', async () => {
    const { seen, onEnd, reader, pass } = setup(false)
    reader.setVoice('junto')
    reader.play()
    await pass(30_000)
    expect(seen).toEqual([1, 2, 3, 4, 5])
    expect(onEnd).toHaveBeenCalledTimes(1)
  })

  it('se uma ligação cala a voz, avisa para a tela ficar em pausa', async () => {
    const { audio, onInterrupted, reader, pass } = setup()
    reader.setVoice('junto')
    reader.play()
    await pass(600)
    audio.playing = false
    await pass(300)
    expect(onInterrupted).toHaveBeenCalledTimes(1)
    expect(audio.src).toBe('')
  })

  it('se a ligação chega numa hora sem voz, solta o som e não fala por cima', async () => {
    const { audio, seen, reader, pass } = setup()
    reader.setVoice('puxa')
    reader.play()
    await pass(2900)
    expect(audio.playing).toBe(false)
    reader.release()
    await pass(10_000)
    expect(audio).toMatchObject({ playing: false, src: '' })
    expect(seen).toEqual([1, 2])
    reader.play()
    await pass(1500)
    expect(audio.src).not.toBe('')
  })

  it('cortada bem no fim do trecho, também fica em pausa em vez de travar', async () => {
    const { audio, onInterrupted, reader, pass } = setup()
    reader.setVoice('junto')
    reader.play()
    await pass(1700)
    audio.playing = false
    await pass(500)
    expect(onInterrupted).toHaveBeenCalledTimes(1)
  })

  it('se o arquivo acaba antes do previsto, segue para a oração seguinte', async () => {
    const { audio, seen, onInterrupted, reader, pass } = setup()
    reader.setVoice('junto')
    reader.play()
    await pass(1500)
    audio.playing = false
    audio.ended = true
    await pass(1200)
    expect(seen).toEqual([1, 2])
    expect(onInterrupted).not.toHaveBeenCalled()
  })

  it('depois de uma falha, voltar à oração tenta a voz outra vez', async () => {
    const { audio, reader, pass } = setup(false)
    reader.setVoice('junto')
    reader.play()
    await pass(600)
    expect(audio.playing).toBe(false)
    audio.works = true
    reader.goTo(0)
    await pass(600)
    expect(audio.playing).toBe(true)
  })

  it('ao fechar, cala e não chama mais ninguém', async () => {
    const { audio, seen, reader, pass } = setup()
    reader.setVoice('junto')
    reader.play()
    await pass(300)
    reader.stop()
    await pass(10_000)
    expect(audio.playing).toBe(false)
    expect(seen).toEqual([])
  })

  it('começa no meio de uma oração, na marca certa do áudio', async () => {
    const { audio, reader, pass } = setup()
    reader.setVoice('junto')
    reader.goTo(4)
    reader.play()
    await pass(400)
    expect(audio.currentTime).toBeGreaterThanOrEqual(1)
  })
})
