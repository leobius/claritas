import { browserStore, type KeyValueStore } from '../storage/store'
import type { CopyApi } from './client'
import { createCopyExchange, Halted, type HaltReason } from './copyExchange'
import { forgetOwner, joinOwner } from './copyMark'
import { cloudErrorCode } from './errors'
import { observable, type Observable } from './observable'

export type CopyStatus = 'parada' | 'salvando' | 'em-dia' | 'esperando' | 'outra-pessoa' | 'separada' | HaltReason

export interface CopyState {
  readonly status: CopyStatus
  readonly savedAt: string | null
}

export interface CopySync extends Observable<CopyState> {
  readonly start: (person: string) => Promise<void>
  readonly stop: () => void
  readonly forget: () => void
  readonly changed: () => void
  readonly flush: () => Promise<void>
  readonly join: () => Promise<void>
  readonly keepApart: () => void
}

export interface Timers {
  readonly set: (run: () => void, ms: number) => number
  readonly clear: (id: number) => void
}

interface Options {
  readonly api: CopyApi
  readonly store?: KeyValueStore
  readonly timers?: Timers
}

const HALTED: readonly CopyStatus[] = ['grande-demais', 'sem-espaco', 'versao-nova', 'ilegivel']

export const QUIET_MS = 6_000
export const RETRY_MS = [30_000, 120_000, 600_000] as const

const BROWSER_TIMERS: Timers = { set: (run, ms) => window.setTimeout(run, ms), clear: (id) => window.clearTimeout(id) }

export function createCopySync({ api, store = browserStore(), timers = BROWSER_TIMERS }: Options): CopySync {
  const state = observable<CopyState>({ status: 'parada', savedAt: null })
  const { mark, keep, reload, lookAgain, exchange } = createCopyExchange(api, store)
  let person: string | null = null
  let sending: Promise<void> | null = null
  let isAgain = false
  let timer: number | null = null
  let failures = 0

  const isOwner = (id: string) => person === id && mark().dono === id
  const show = (status: CopyStatus) => state.set({ status, savedAt: person && isOwner(person) ? mark().salvaEm : null })

  const unschedule = () => {
    if (timer !== null) timers.clear(timer)
    timer = null
  }

  const schedule = (ms: number) => {
    unschedule()
    timer = timers.set(() => {
      timer = null
      void run()
    }, ms)
  }

  const fail = (error: unknown) => {
    if (error instanceof Halted) return show(error.reason)
    const code = cloudErrorCode(error)
    if (code === 'grande-demais') return show(code)
    if (code === 'sem-conta' || code === 'sem-perfil') return show('parada')
    if (code !== 'sem-rede') console.error('Falha ao guardar a cópia', error)
    schedule(RETRY_MS[Math.min(failures, RETRY_MS.length - 1)])
    failures += 1
    show('esperando')
  }

  const attempt = async (owner: string) => {
    if (!HALTED.includes(state.read().status)) show('salvando')
    try {
      await exchange(() => isOwner(owner))
      if (!isOwner(owner)) return
      failures = 0
      show('em-dia')
    } catch (error) {
      if (isOwner(owner)) fail(error)
    }
  }

  const sendAll = async (): Promise<void> => {
    do {
      isAgain = false
      if (person && isOwner(person)) await attempt(person)
    } while (isAgain)
    sending = null
  }

  const run = async (): Promise<void> => {
    if (sending) {
      isAgain = true
      return sending
    }
    if (!person || !isOwner(person)) return
    sending = sendAll()
    await sending
  }

  const stop = () => {
    person = null
    failures = 0
    unschedule()
    lookAgain()
    show('parada')
  }

  const join = async () => {
    if (!person) return
    keep(joinOwner(person))
    lookAgain()
    await run()
  }

  return {
    read: state.read,
    subscribe: state.subscribe,
    stop,
    join,
    start: async (id) => {
      if (person === id) return
      person = id
      reload()
      const { dono, separada } = mark()
      if (dono === null) return join()
      if (dono === id) return run()
      show(separada === id ? 'separada' : 'outra-pessoa')
    },
    forget: () => {
      stop()
      keep(forgetOwner())
    },
    changed: () => {
      if (person && isOwner(person)) schedule(QUIET_MS)
    },
    flush: async () => {
      if (timer === null) return sending ?? undefined
      unschedule()
      await run()
    },
    keepApart: () => {
      if (!person) return
      keep({ ...mark(), separada: person })
      show('separada')
    },
  }
}
