import { PATH_IDS, type PathId } from '../paths/types'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export const MOTIVES = ['primeira-vez', 'voltar', 'rezar', 'fundo'] as const

export type Motive = (typeof MOTIVES)[number]

export interface Stop {
  readonly id: PathId
  readonly passo: number
  readonly em: string
}

export interface Journey {
  readonly motivo: Motive | null
  readonly parado: Stop | null
  readonly feitos: readonly PathId[]
  readonly ultimo: string | null
  readonly dispensado: boolean
}

interface Reached {
  readonly id: PathId
  readonly passo: number
  readonly total: number
}

export const EMPTY_JOURNEY: Journey = { motivo: null, parado: null, feitos: [], ultimo: null, dispensado: false }

const KEY = 'jornada'
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/

export function chooseMotive(journey: Journey, motivo: Motive): Journey {
  return { ...journey, motivo, dispensado: false }
}

export function reachStep(journey: Journey, { id, passo, total }: Reached, todayKey: string): Journey {
  const isSamePath = journey.parado?.id === id
  if (passo === 0) return isSamePath ? { ...journey, parado: null } : journey
  if (passo < total - 1) return { ...journey, parado: { id, passo, em: todayKey } }
  return {
    ...journey,
    parado: isSamePath ? null : journey.parado,
    feitos: journey.feitos.includes(id) ? journey.feitos : [...journey.feitos, id],
    ultimo: journey.feitos.includes(id) ? journey.ultimo : todayKey,
  }
}

export function resumeAt({ parado }: Journey, id: PathId, total: number): number {
  return parado?.id === id && parado.passo < total - 1 ? parado.passo : 0
}

export function dismissStep(journey: Journey): Journey {
  return { ...journey, parado: null, dispensado: true }
}

function pathIdOf(raw: unknown): PathId | undefined {
  return PATH_IDS.find((id) => id === raw)
}

function parseStop(raw: unknown): Stop | null {
  if (!isRecord(raw)) return null
  const id = pathIdOf(raw.id)
  const { passo, em } = raw
  if (!id || typeof passo !== 'number' || !Number.isInteger(passo) || passo < 1) return null
  return typeof em === 'string' && DATE_KEY.test(em) ? { id, passo, em } : null
}

export function parseJourney(raw: unknown): Journey {
  if (!isRecord(raw)) return EMPTY_JOURNEY
  const { feitos, ultimo } = raw
  return {
    motivo: MOTIVES.find((motive) => motive === raw.motivo) ?? null,
    parado: parseStop(raw.parado),
    feitos: Array.isArray(feitos) ? PATH_IDS.filter((id) => feitos.includes(id)) : [],
    ultimo: typeof ultimo === 'string' && DATE_KEY.test(ultimo) ? ultimo : null,
    dispensado: raw.dispensado === true,
  }
}

export function loadJourney(store: KeyValueStore | undefined = browserStore()): Journey {
  return parseJourney(readJson(store, KEY))
}

export function persistJourney(journey: Journey, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, journey)
}
