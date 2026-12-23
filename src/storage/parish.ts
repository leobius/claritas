import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export interface MassTime {
  readonly dia: number
  readonly hora: string
}

export interface ChurchPlace {
  readonly id: string
  readonly nome: string
  readonly endereco: string
  readonly cidade: string
  readonly uf: string
  readonly lat: number
  readonly lon: number
  readonly telefone: string
}

export interface Parish {
  readonly nome: string
  readonly missas: readonly MassTime[]
  readonly lembrar: boolean
  readonly anotacoes: string
  readonly lugar?: ChurchPlace
  readonly capa?: number
}

export const NO_PARISH: Parish = { nome: '', missas: [], lembrar: false, anotacoes: '' }
export const PARISH_NAME_MAX = 60
export const MASS_TIMES_MAX = 6
export const PARISH_NOTES_MAX = 4000

const KEY = 'paroquia'
const LAST_WEEKDAY = 6
const HOUR_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/
const TEXT_FIELDS = ['id', 'nome', 'endereco', 'cidade', 'uf', 'telefone'] as const

function isMassTime(value: unknown): value is MassTime {
  if (!isRecord(value) || typeof value.dia !== 'number' || typeof value.hora !== 'string') return false
  return Number.isInteger(value.dia) && value.dia >= 0 && value.dia <= LAST_WEEKDAY && HOUR_PATTERN.test(value.hora)
}

function isPlace(value: unknown): value is ChurchPlace {
  return isRecord(value) && TEXT_FIELDS.every((field) => typeof value[field] === 'string') && Number.isFinite(value.lat) && Number.isFinite(value.lon)
}

function copyPlace({ id, nome, endereco, cidade, uf, lat, lon, telefone }: ChurchPlace): ChurchPlace {
  return { id, nome, endereco, cidade, uf, lat, lon, telefone: telefone.replace(/\D/g, '') }
}

function isSame(a: MassTime, b: MassTime): boolean {
  return a.dia === b.dia && a.hora === b.hora
}

function arrange(times: readonly MassTime[]): readonly MassTime[] {
  const unique = times.filter((time, index) => times.findIndex((other) => isSame(other, time)) === index)
  return unique
    .map(({ dia, hora }) => ({ dia, hora }))
    .sort((a, b) => a.dia - b.dia || a.hora.localeCompare(b.hora))
    .slice(0, MASS_TIMES_MAX)
}

export function parseParish(raw: unknown): Parish {
  if (!isRecord(raw) || typeof raw.nome !== 'string') return NO_PARISH
  const named = nameParish(NO_PARISH, raw.nome)
  if (named.nome === '') return NO_PARISH
  const missas = Array.isArray(raw.missas) ? arrange(raw.missas.filter(isMassTime)) : []
  return {
    ...named,
    missas,
    lembrar: raw.lembrar === true && missas.length > 0,
    anotacoes: typeof raw.anotacoes === 'string' ? raw.anotacoes.slice(0, PARISH_NOTES_MAX) : '',
    ...(isPlace(raw.lugar) ? { lugar: copyPlace(raw.lugar) } : {}),
    ...(Number.isInteger(raw.capa) ? { capa: raw.capa as number } : {}),
  }
}

export function nameParish({ lugar: _place, ...parish }: Parish, nome: string): Parish {
  return { ...parish, nome: nome.trim().slice(0, PARISH_NAME_MAX).trim() }
}

export function chooseChurch(parish: Parish, church: ChurchPlace): Parish {
  const chosen = { ...parish, nome: church.nome, lugar: copyPlace(church) }
  const isAnother = parish.lugar !== undefined && parish.lugar.id !== church.id
  return isAnother ? { ...chosen, missas: [], lembrar: false } : chosen
}

export function writeParishNotes(parish: Parish, anotacoes: string): Parish {
  return { ...parish, anotacoes: anotacoes.slice(0, PARISH_NOTES_MAX) }
}

export function setCover(parish: Parish, capa: number | undefined): Parish {
  return { ...parish, capa }
}

export function addMassTime(parish: Parish, time: MassTime): Parish {
  if (!isMassTime(time) || parish.missas.length >= MASS_TIMES_MAX) return parish
  return { ...parish, missas: arrange([...parish.missas, time]) }
}

export function removeMassTime(parish: Parish, time: MassTime): Parish {
  const missas = parish.missas.filter((item) => !isSame(item, time))
  return { ...parish, missas, lembrar: parish.lembrar && missas.length > 0 }
}

export function setReminder(parish: Parish, lembrar: boolean): Parish {
  return { ...parish, lembrar: lembrar && parish.missas.length > 0 }
}

export function mergeParish(current: Parish, incoming: Parish): Parish {
  return current.nome === '' ? setCover(setReminder(incoming, false), undefined) : current
}

export function loadParish(store: KeyValueStore | undefined = browserStore()): Parish {
  return parseParish(readJson(store, KEY))
}

export function persistParish(parish: Parish, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, parish)
}
