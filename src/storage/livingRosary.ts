import { isDayKey, isHour } from '../together/when'
import { cleanName } from './preferences'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export const PLACES_COUNT = 20

export interface LivingRosary {
  readonly grupo: string
  readonly lugar: number
  readonly organiza: boolean
  readonly nomes: readonly string[]
  readonly rezadoEm: string
  readonly hora: string
}

const KEY = 'rosario-vivo'
const NOBODY: readonly string[] = Array.from({ length: PLACES_COUNT }, () => '')

export function isPlace(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= PLACES_COUNT
}

function create(grupo: string, lugar: number, organiza: boolean): LivingRosary {
  return { grupo: cleanName(grupo), lugar, organiza, nomes: NOBODY, rezadoEm: '', hora: '' }
}

export function startGroup(grupo: string, lugar: number): LivingRosary {
  return create(grupo, lugar, true)
}

export function joinGroup(grupo: string, lugar: number): LivingRosary {
  return create(grupo, lugar, false)
}

type PlaceInvite = Pick<LivingRosary, 'grupo' | 'lugar'>

export function isOwnGroup({ organiza, grupo }: LivingRosary, invite: PlaceInvite): boolean {
  return organiza && grupo === cleanName(invite.grupo)
}

export function acceptPlace(current: LivingRosary | null, { grupo, lugar }: PlaceInvite): LivingRosary {
  if (current && isOwnGroup(current, { grupo, lugar })) return current
  return { ...joinGroup(grupo, lugar), hora: current?.hora ?? '' }
}

export function parseLivingRosary(raw: unknown): LivingRosary | null {
  if (!isRecord(raw) || !isPlace(raw.lugar)) return null
  const names = Array.isArray(raw.nomes) ? raw.nomes : []
  return {
    ...create(typeof raw.grupo === 'string' ? raw.grupo : '', raw.lugar, raw.organiza === true),
    nomes: NOBODY.map((_, index) => cleanName(names[index])),
    rezadoEm: isDayKey(raw.rezadoEm) ? raw.rezadoEm : '',
    hora: isHour(raw.hora) ? raw.hora : '',
  }
}

export function namePlace(group: LivingRosary, lugar: number, name: string): LivingRosary {
  return { ...group, nomes: group.nomes.map((current, index) => (index === lugar - 1 ? cleanName(name) : current)) }
}

export function takePlace(group: LivingRosary, lugar: number): LivingRosary {
  return isPlace(lugar) ? { ...namePlace(group, lugar, ''), lugar } : group
}

export function emptyPlaces({ lugar, nomes }: LivingRosary): readonly number[] {
  return nomes.flatMap((name, index) => (name === '' && index + 1 !== lugar ? [index + 1] : []))
}

export function nextEmptyPlace(group: LivingRosary): number | undefined {
  return emptyPlaces(group)[0]
}

export function setDecadeHour(group: LivingRosary, hora: string): LivingRosary {
  return { ...group, hora: isHour(hora) ? hora : '' }
}

export function markPrayed(group: LivingRosary, todayKey: string): LivingRosary {
  return { ...group, rezadoEm: todayKey }
}

export function isPrayedOn({ rezadoEm }: LivingRosary, todayKey: string): boolean {
  return rezadoEm === todayKey
}

export function loadLivingRosary(store: KeyValueStore | undefined = browserStore()): LivingRosary | null {
  return parseLivingRosary(readJson(store, KEY))
}

export function persistLivingRosary(group: LivingRosary | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, group)
}
