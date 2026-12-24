import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { openLoop } from './loop'

const TRACK = { file: '/sons/fundo.ogg', startS: 1, endS: 289 }

function fakeContext() {
  const source = { buffer: null, loop: false, loopStart: 0, loopEnd: 0, connect: vi.fn(), start: vi.fn() }
  const gain = {
    value: 0,
    cancelScheduledValues: vi.fn(),
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: (volume: number) => {
      gain.value = volume
    },
  }
  const context = {
    state: 'running',
    currentTime: 0,
    destination: {},
    createGain: () => ({ gain, connect: vi.fn() }),
    createBufferSource: () => source,
    decodeAudioData: vi.fn(async () => ({ duration: 290 })),
    resume: vi.fn(async () => {
      context.state = 'running'
    }),
    suspend: vi.fn(async () => {
      context.state = 'suspended'
    }),
    close: vi.fn(async () => {
      context.state = 'closed'
    }),
  }
  return { context, source, gain }
}

describe('a música em círculo', () => {
  let fake: ReturnType<typeof fakeContext>
  const answer = vi.fn()

  beforeEach(() => {
    vi.useFakeTimers()
    fake = fakeContext()
    answer.mockResolvedValue({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) })
    vi.stubGlobal('fetch', answer)
    vi.stubGlobal('AudioContext', function AudioContext() {
      return fake.context
    })
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('repete só o miolo do arquivo, no volume pedido enquanto carregava', async () => {
    const loop = openLoop(TRACK, vi.fn())
    loop.fadeTo(0.4, 2)
    expect(fake.source.start).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(0)
    expect(fake.source).toMatchObject({ loop: true, loopStart: 1, loopEnd: 289 })
    expect(fake.source.start).toHaveBeenCalledWith(0, 1)
    expect(fake.gain.value).toBe(0.4)
  })

  it('desligado antes de carregar, não chega a tocar', async () => {
    const onFail = vi.fn()
    openLoop(TRACK, onFail).close()
    await vi.advanceTimersByTimeAsync(2000)
    expect(fake.source.start).not.toHaveBeenCalled()
    expect(fake.context.state).toBe('closed')
    expect(onFail).not.toHaveBeenCalled()
  })

  it('em silêncio, o motor de som descansa, e acorda quando a música volta', async () => {
    const loop = openLoop(TRACK, vi.fn())
    loop.fadeTo(0.4, 2)
    await vi.advanceTimersByTimeAsync(0)
    loop.fadeTo(0, 2)
    await vi.advanceTimersByTimeAsync(1900)
    expect(fake.context.state).toBe('running')
    await vi.advanceTimersByTimeAsync(200)
    expect(fake.context.state).toBe('suspended')
    loop.fadeTo(0.4, 2)
    await vi.advanceTimersByTimeAsync(3000)
    expect(fake.context.state).toBe('running')
    expect(fake.source.start).toHaveBeenCalledTimes(1)
  })

  it('se o arquivo não vem ou não abre, avisa uma vez', async () => {
    const onFail = vi.fn()
    answer.mockResolvedValueOnce({ ok: false, status: 404 })
    openLoop(TRACK, onFail)
    await vi.advanceTimersByTimeAsync(0)
    expect(onFail).toHaveBeenCalledTimes(1)
    fake.context.decodeAudioData.mockRejectedValueOnce(new Error('formato'))
    openLoop(TRACK, onFail)
    await vi.advanceTimersByTimeAsync(0)
    expect(onFail).toHaveBeenCalledTimes(2)
    expect(fake.source.start).not.toHaveBeenCalled()
  })
})
