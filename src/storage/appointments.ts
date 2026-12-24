import { isDayKey, isHour } from '../together/when'
import { cleanName } from './preferences'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type AppointmentKind = 'terco' | 'missa'

export interface Appointment {
  readonly id: number
  readonly tipo: AppointmentKind
  readonly dia: string
  readonly hora: string
  readonly com: string
  readonly lugar: string
}

export type NewAppointment = Omit<Appointment, 'id'>

export const APPOINTMENTS_MAX = 10

const KEY = 'combinados'
const PLACE_MAX = 80

function isKind(value: unknown): value is AppointmentKind {
  return value === 'terco' || value === 'missa'
}

function parseItem(raw: unknown): readonly Appointment[] {
  if (!isRecord(raw) || !Number.isInteger(raw.id) || !isKind(raw.tipo) || !isDayKey(raw.dia) || !isHour(raw.hora)) return []
  const lugar = typeof raw.lugar === 'string' ? raw.lugar.trim().slice(0, PLACE_MAX) : ''
  return [{ id: raw.id as number, tipo: raw.tipo, dia: raw.dia, hora: raw.hora, com: cleanName(raw.com), lugar }]
}

function isSame(a: NewAppointment, b: NewAppointment): boolean {
  return a.tipo === b.tipo && a.dia === b.dia && a.hora === b.hora
}

function inOrder(a: Appointment, b: Appointment): number {
  return a.dia.localeCompare(b.dia) || a.hora.localeCompare(b.hora)
}

function arrange(items: readonly Appointment[]): readonly Appointment[] {
  return [...items].sort(inOrder).slice(-APPOINTMENTS_MAX)
}

export function parseAppointments(raw: unknown): readonly Appointment[] {
  if (!Array.isArray(raw)) return []
  const items = raw.flatMap(parseItem)
  return arrange(items.filter((item, index) => items.findIndex((other) => other.id === item.id) === index))
}

export function addAppointment(items: readonly Appointment[], input: NewAppointment): readonly Appointment[] {
  if (items.some((item) => isSame(item, input))) return items
  const id = Math.max(0, ...items.map((item) => item.id)) + 1
  return arrange([...items, ...parseItem({ id, ...input })])
}

export function removeAppointment(items: readonly Appointment[], id: number): readonly Appointment[] {
  return items.filter((item) => item.id !== id)
}

export function upcomingAppointments(items: readonly Appointment[], todayKey: string): readonly Appointment[] {
  return items.filter((item) => item.dia >= todayKey)
}

export function loadAppointments(store: KeyValueStore | undefined = browserStore()): readonly Appointment[] {
  return parseAppointments(readJson(store, KEY))
}

export function persistAppointments(items: readonly Appointment[], store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, items)
}
