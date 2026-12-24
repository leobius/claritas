import { daysBetween, fromIsoKey } from '../liturgy/dates'
import type { Page } from '../navigation/routes'
import type { Journey, Motive } from '../storage/journey'
import type { PathId } from './types'

const STOP_LASTS_DAYS = 30

export const STEPS_BY_MOTIVE: Readonly<Record<Motive, readonly PathId[]>> = {
  'primeira-vez': ['primeira-vez', 'comecar-a-rezar', 'depois-da-primeira'],
  voltar: ['voltar', 'comecar-a-rezar', 'diante-do-sacrario'],
  rezar: ['comecar-a-rezar', 'diante-do-sacrario', 'primeira-vez'],
  fundo: ['diante-do-sacrario'],
}

export interface NextStep {
  readonly tipo: 'parado' | 'sugestao'
  readonly id: PathId
}

export function nextStep({ motivo, parado, feitos, dispensado }: Journey, todayKey: string): NextStep | undefined {
  const isFresh = parado !== null && daysBetween(fromIsoKey(parado.em), fromIsoKey(todayKey)) <= STOP_LASTS_DAYS
  if (isFresh) return { tipo: 'parado', id: parado.id }
  if (dispensado || motivo === null) return undefined
  const id = STEPS_BY_MOTIVE[motivo].find((step) => !feitos.includes(step))
  return id && { tipo: 'sugestao', id }
}

export function firstPage(motive: Motive): Page | undefined {
  return motive === 'fundo' ? undefined : { kind: 'caminho', id: STEPS_BY_MOTIVE[motive][0] }
}
