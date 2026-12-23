import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export const MOMENT_IDS = ['manha', 'angelus', 'terco', 'noite'] as const

export type MomentId = (typeof MOMENT_IDS)[number]

export interface MomentSetting {
  readonly ligado: boolean
  readonly hora: string
  readonly dias: readonly number[]
}

export interface Routine {
  readonly momentos: Readonly<Record<MomentId, MomentSetting>>
  readonly discreto: boolean
  readonly convidado: boolean
}

const EVERY_DAY: readonly number[] = [0, 1, 2, 3, 4, 5, 6]
const KEY = 'rotina'
const HOUR_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/

export const ROSARY_HOURS = { manha: '07:15', noite: '21:30' } as const

function momentAt(hora: string): MomentSetting {
  return { ligado: false, hora, dias: EVERY_DAY }
}

export const DEFAULT_ROUTINE: Routine = {
  momentos: { manha: momentAt('07:00'), angelus: momentAt('12:00'), terco: momentAt(ROSARY_HOURS.noite), noite: momentAt('22:00') },
  discreto: false,
  convidado: false,
}

function arrangeDays(raw: unknown): readonly number[] {
  const days = Array.isArray(raw) ? EVERY_DAY.filter((day) => raw.includes(day)) : []
  return days.length > 0 ? days : EVERY_DAY
}

function parseMoment(raw: unknown, fallback: MomentSetting): MomentSetting {
  if (!isRecord(raw)) return fallback
  const hora = typeof raw.hora === 'string' && HOUR_PATTERN.test(raw.hora) ? raw.hora : fallback.hora
  return { ligado: raw.ligado === true, hora, dias: arrangeDays(raw.dias) }
}

function mapMoments(update: (id: MomentId) => MomentSetting): Routine['momentos'] {
  return { manha: update('manha'), angelus: update('angelus'), terco: update('terco'), noite: update('noite') }
}

export function parseRoutine(raw: unknown): Routine {
  if (!isRecord(raw)) return DEFAULT_ROUTINE
  const moments = isRecord(raw.momentos) ? raw.momentos : {}
  return {
    momentos: mapMoments((id) => parseMoment(moments[id], DEFAULT_ROUTINE.momentos[id])),
    discreto: raw.discreto === true,
    convidado: raw.convidado === true,
  }
}

function changeMoment(routine: Routine, id: MomentId, change: Partial<MomentSetting>): Routine {
  return { ...routine, momentos: { ...routine.momentos, [id]: { ...routine.momentos[id], ...change } } }
}

export function switchMoment(routine: Routine, id: MomentId, ligado: boolean): Routine {
  return changeMoment(routine, id, { ligado })
}

export function setMomentHour(routine: Routine, id: MomentId, hora: string): Routine {
  return HOUR_PATTERN.test(hora) ? changeMoment(routine, id, { hora }) : routine
}

export function toggleMomentDay(routine: Routine, id: MomentId, day: number): Routine {
  const { dias } = routine.momentos[id]
  const next = EVERY_DAY.filter((item) => (item === day ? !dias.includes(item) : dias.includes(item)))
  return next.length === 0 ? changeMoment(routine, id, { ligado: false, dias: EVERY_DAY }) : changeMoment(routine, id, { dias: next })
}

export function setDiscreet(routine: Routine, discreto: boolean): Routine {
  return { ...routine, discreto }
}

export function markInvited(routine: Routine): Routine {
  return { ...routine, convidado: true }
}

export function silence(routine: Routine): Routine {
  return { ...routine, momentos: mapMoments((id) => ({ ...routine.momentos[id], ligado: false })) }
}

function isUntouched(routine: Routine): boolean {
  return JSON.stringify(routine.momentos) === JSON.stringify(DEFAULT_ROUTINE.momentos)
}

export function mergeRoutine(current: Routine, incoming: Routine): Routine {
  if (!isUntouched(current)) return current
  return { ...silence(incoming), discreto: current.discreto || incoming.discreto, convidado: current.convidado || incoming.convidado }
}

export function loadRoutine(store: KeyValueStore | undefined = browserStore()): Routine {
  return parseRoutine(readJson(store, KEY))
}

export function persistRoutine(routine: Routine, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, routine)
}
