import { daysBetween, fromIsoKey } from '../liturgy/dates'
import type { Page } from '../navigation/routes'
import type { Journey, Motive } from '../storage/journey'
import type { PathId } from './types'

const STOP_LASTS_DAYS = 30
const SETTLE_DAYS = 21
const FOR_LATER: ReadonlySet<PathId> = new Set(['um-mes-depois', 'meu-lugar'])

export const STEPS_BY_MOTIVE: Readonly<Record<Motive, readonly PathId[]>> = {
  'primeira-vez': ['primeira-vez', 'comecar-a-rezar', 'depois-da-primeira', 'um-mes-depois', 'meu-lugar'],
  voltar: ['voltar', 'comecar-a-rezar', 'diante-do-sacrario', 'um-mes-depois', 'meu-lugar'],
  rezar: ['comecar-a-rezar', 'diante-do-sacrario', 'primeira-vez', 'um-mes-depois', 'meu-lugar'],
  fundo: ['diante-do-sacrario', 'meu-lugar'],
}

export interface NextStep {
  readonly tipo: 'parado' | 'sugestao'
  readonly id: PathId
}

function daysSince(dayKey: string, todayKey: string): number {
  return daysBetween(fromIsoKey(dayKey), fromIsoKey(todayKey))
}

export function nextStep({ motivo, parado, feitos, ultimo, dispensado }: Journey, todayKey: string): NextStep | undefined {
  const isFresh = parado !== null && daysSince(parado.em, todayKey) <= STOP_LASTS_DAYS
  if (isFresh) return { tipo: 'parado', id: parado.id }
  if (dispensado || motivo === null) return undefined
  const id = STEPS_BY_MOTIVE[motivo].find((step) => !feitos.includes(step))
  if (!id || (FOR_LATER.has(id) && ultimo !== null && daysSince(ultimo, todayKey) < SETTLE_DAYS)) return undefined
  return { tipo: 'sugestao', id }
}

export function firstPage(motive: Motive): Page | undefined {
  return motive === 'fundo' ? undefined : { kind: 'caminho', id: STEPS_BY_MOTIVE[motive][0] }
}
