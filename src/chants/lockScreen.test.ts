import { describe, expect, it, vi } from 'vitest'
import { createStore } from './store'
import type { Clock, PlayerState, TrackPlayer } from './engine'
import { connectLockScreen, freshPlace, SYSTEM_SKIP_S } from './lockScreen'
import type { Track } from './types'

const STORY: Track = { slug: 'historia', titulo: 'Santo Estêvão', tema: '', arquivo: '', interprete: 'Voz sintética', genero: 'História do santo', duracao: 147 }

type Handler = (details: { readonly seekTime?: number | null; readonly seekOffset?: number }) => void

function setup() {
  const state = createStore<PlayerState>({ current: null, status: 'paused' })
  const clock = createStore<Clock>({ place: 0, length: 147 })
  const jumps = createStore(0)
  const controls = { resume: vi.fn(), pause: vi.fn(), stop: vi.fn(), seekTo: vi.fn(), skip: vi.fn() }
  const player = { ...controls, state: state.get, clock: clock.get, onState: state.listen, onJump: jumps.listen } as unknown as TrackPlayer
  const told: [string, unknown][] = []
  const handlers = new Map<string, Handler>()
  const note = (name: string) => async (value: unknown) => void told.push([name, value])
  const session = {
    setMetadata: note('faixa'),
    setPositionState: note('lugar'),
    setPlaybackState: note('estado'),
    setActionHandler: async ({ action }: { action: string }, handler: Handler) => void handlers.set(action, handler),
  }
  const leave = connectLockScreen(player, (task) => void task(session as never))
  return { state, clock, jumps, controls, told, handlers, leave }
}

describe('tela bloqueada', () => {
  it('ao tocar, diz a faixa, a duração e o lugar antes de dizer que toca', () => {
    const { state, told } = setup()
    state.set({ current: STORY, status: 'playing' })
    expect(told).toEqual([
      ['faixa', { title: 'Santo Estêvão', artist: 'Voz sintética', album: 'Claritas · História do santo' }],
      ['lugar', { duration: 147, position: 0, playbackRate: 1 }],
      ['estado', { playbackState: 'playing' }],
    ])
  })

  it('ao pausar, diz onde parou, sem repetir a faixa', () => {
    const { state, clock, told } = setup()
    state.set({ current: STORY, status: 'playing' })
    told.length = 0
    clock.set({ place: 42.5, length: 147 })
    state.set({ current: STORY, status: 'paused' })
    expect(told).toEqual([
      ['lugar', { duration: 147, position: 42.5, playbackRate: 1 }],
      ['estado', { playbackState: 'paused' }],
    ])
  })

  it('ao buscar ou quando a duração chega, diz o novo lugar', () => {
    const { state, clock, jumps, told } = setup()
    state.set({ current: STORY, status: 'playing' })
    told.length = 0
    clock.set({ place: 12, length: 146.8 })
    jumps.set(1)
    expect(told).toEqual([['lugar', { duration: 146.8, position: 12, playbackRate: 1 }]])
  })

  it('ao fechar, tira os controles; sem faixa, não diz lugar nenhum', () => {
    const { state, jumps, told } = setup()
    state.set({ current: STORY, status: 'playing' })
    told.length = 0
    state.set({ current: null, status: 'paused' })
    jumps.set(1)
    expect(told).toEqual([['estado', { playbackState: 'none' }]])
  })

  it('atende os botões do sistema', async () => {
    const { handlers, controls } = setup()
    await vi.waitFor(() => expect(handlers.size).toBe(6))
    handlers.get('seekto')?.({ seekTime: 60 })
    handlers.get('seekto')?.({ seekTime: null })
    expect(controls.seekTo.mock.calls).toEqual([[60]])
    handlers.get('seekbackward')?.({})
    handlers.get('seekforward')?.({})
    handlers.get('seekbackward')?.({ seekOffset: 5 })
    expect(controls.skip.mock.calls).toEqual([[-SYSTEM_SKIP_S], [SYSTEM_SKIP_S], [-5]])
    handlers.get('play')?.({})
    handlers.get('pause')?.({})
    handlers.get('stop')?.({})
    expect([controls.resume, controls.pause, controls.stop].map(({ mock }) => mock.calls.length)).toEqual([1, 1, 1])
  })

  it('nunca manda duas vezes a mesma posição, que o plugin do Android ignoraria', () => {
    expect(freshPlace(12.3456, -1)).toBe(12345)
    expect(freshPlace(0, 0)).toBe(1)
    expect(freshPlace(147, 147_000)).toBe(146_999)
  })

  it('depois de sair, não diz mais nada', () => {
    const { state, told, leave } = setup()
    leave()
    state.set({ current: STORY, status: 'playing' })
    expect(told).toEqual([])
  })
})
