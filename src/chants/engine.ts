import { takeTurn } from '../voice/oneAtATime'
import { createDeck, type Deck, type DeckEvent } from './deck'
import { failureOf, type Failure } from './failure'
import { sourceOf } from './source'
import { createStore, type Listen, type Store } from './store'
import type { Track } from './types'

export const LOADING_LIMIT_MS = 20_000

export interface PlayerState {
  readonly current: Track | null
  readonly status: 'paused' | 'loading' | 'playing' | 'failed'
  readonly failure?: Failure
}

export interface Clock {
  readonly place: number
  readonly length: number
}

export interface TrackPlayer {
  readonly state: () => PlayerState
  readonly clock: () => Clock
  readonly at: () => number
  readonly play: (track: Track) => void
  readonly toggle: () => void
  readonly resume: () => void
  readonly pause: () => void
  readonly stop: () => void
  readonly seekTo: (seconds: number) => void
  readonly skip: (seconds: number) => void
  readonly onState: Listen
  readonly onClock: Listen
  readonly onJump: Listen
}

interface Parts {
  readonly openAudio: () => HTMLAudioElement
  readonly isOnline: () => boolean
  readonly addressOf?: (track: Track) => string
}

const IDLE: PlayerState = { current: null, status: 'paused' }

function readClock(deck: Deck, track: Track | null): Clock {
  const real = deck.length()
  const length = Number.isFinite(real) && real > 0 ? real : (track?.duracao ?? 0)
  return { length, place: Math.min(deck.at(), length) }
}

function withPatience(state: Store<PlayerState>, giveUp: () => void): (next: PlayerState) => void {
  let patience: ReturnType<typeof setTimeout> | undefined
  return (next) => {
    clearTimeout(patience)
    if (next.status === 'loading') patience = setTimeout(giveUp, LOADING_LIMIT_MS)
    state.set(next)
  }
}

interface Desk {
  readonly deck: Deck
  readonly state: Store<PlayerState>
  readonly clock: Store<Clock>
}

function createStatus({ deck, state, clock }: Desk, isOnline: () => boolean) {
  const fail = () => {
    const { current } = state.get()
    if (!current) return
    show({ current, status: 'failed', failure: failureOf(current, isOnline()) })
    deck.pause()
  }
  const show = withPatience(state, fail)
  const follow = () => clock.set(readClock(deck, state.get().current))
  const settle = (status: 'paused' | 'loading' | 'playing') => {
    const { current, status: before } = state.get()
    if (!current || before === 'failed' || before === status) return
    follow()
    show({ current, status })
  }
  return { fail, show, follow, settle }
}

type StatusKeeper = ReturnType<typeof createStatus>

function createControls({ deck, state, clock }: Desk, { fail, show, follow, settle }: StatusKeeper, addressOf: (track: Track) => string) {
  const pause = () => {
    deck.pause()
    settle('paused')
  }
  const stop = () => {
    deck.eject()
    show(IDLE)
    follow()
  }
  const play = (track: Track) => {
    const { current, status } = state.get()
    const isSame = current?.slug === track.slug
    takeTurn(pause)
    if (!isSame || status === 'failed' || deck.isBroken()) deck.load(addressOf(track), isSame ? clock.get().place : 0)
    clock.set(readClock(deck, track))
    show({ current: track, status: track.naInternet && !deck.isReady() ? 'loading' : 'playing' })
    deck.start().catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === 'AbortError')) fail()
    })
  }
  const resume = () => {
    const { current } = state.get()
    if (current) play(current)
  }
  const toggle = () => (deck.isPaused() || state.get().status === 'failed' ? resume() : pause())
  const seekTo = (seconds: number) => {
    const { current, status } = state.get()
    if (!current || status === 'failed') return
    deck.seek(Math.min(Math.max(0, seconds), clock.get().length))
    follow()
  }
  return { play, toggle, resume, pause, stop, seekTo, skip: (seconds: number) => seekTo(deck.at() + seconds) }
}

function reactionsOf({ deck, state }: Desk, { fail, follow, settle }: StatusKeeper, stop: () => void, announceJump: () => void): Readonly<Record<DeckEvent, () => void>> {
  const hasFailed = () => state.get().status === 'failed'
  return {
    playing: () => {
      if (!deck.isPaused()) settle('playing')
    },
    waiting: () => {
      if (!deck.isPaused() && state.get().current?.naInternet) settle('loading')
    },
    pause: () => settle('paused'),
    ended: () => (state.get().current?.falada ? stop() : settle('paused')),
    error: fail,
    time: () => {
      if (!hasFailed()) follow()
    },
    jump: () => {
      if (hasFailed()) return
      follow()
      announceJump()
    },
  }
}

export function createPlayer({ openAudio, isOnline, addressOf = sourceOf }: Parts): TrackPlayer {
  const state = createStore(IDLE)
  const clock = createStore<Clock>({ place: 0, length: 0 })
  const jumps = createStore(0)
  const deck = createDeck(openAudio, (event) => reactions[event]())
  const desk: Desk = { deck, state, clock }
  const keeper = createStatus(desk, isOnline)
  const controls = createControls(desk, keeper, addressOf)
  const reactions = reactionsOf(desk, keeper, controls.stop, () => jumps.set(jumps.get() + 1))
  return { ...controls, state: state.get, clock: clock.get, at: deck.at, onState: state.listen, onClock: clock.listen, onJump: jumps.listen }
}
