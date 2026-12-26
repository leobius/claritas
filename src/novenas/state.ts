import { fromIsoKey } from '../liturgy/dates'
import { dateAhead } from '../liturgy/labels'
import { isLongOver, novenaDay, type NovenaProgress } from '../storage/novenas'
import { novenaLength } from './length'
import { ordinalOf } from './ordinal'

export type NovenaState =
  | { readonly tipo: 'parada' }
  | { readonly tipo: 'marcada'; readonly quando: string }
  | { readonly tipo: 'hoje'; readonly dia: number; readonly rezada: boolean }
  | { readonly tipo: 'concluida' }

export function novenaState(progress: NovenaProgress | undefined, todayKey: string): NovenaState {
  if (!progress || isLongOver(progress, todayKey)) return { tipo: 'parada' }
  const dia = novenaDay(progress, todayKey)
  if (dia < 1) return { tipo: 'marcada', quando: dateAhead(fromIsoKey(progress.startDate), todayKey) }
  if (dia > novenaLength(progress.prayerId)) return { tipo: 'concluida' }
  return { tipo: 'hoje', dia, rezada: progress.prayedOn === todayKey }
}

export function openedDays(state: NovenaState, length: number): number {
  if (state.tipo === 'concluida') return length
  if (state.tipo !== 'hoje') return 0
  return state.rezada ? state.dia : state.dia - 1
}

export function stateLine(state: NovenaState, length: number): string {
  if (state.tipo === 'parada') return ''
  if (state.tipo === 'marcada') return `Começa em ${state.quando}`
  if (state.tipo === 'concluida') return `Os ${length} dias terminaram. Agradeça, seja qual for a resposta.`
  if (!state.rezada) return `Hoje é o ${ordinalOf(state.dia)} dia`
  return state.dia === length ? 'Você rezou o último dia. Deus seja louvado.' : `${ordinalOf(state.dia)} dia rezado. Amanhã, o ${ordinalOf(state.dia + 1)}.`
}

export function rowLabel(state: NovenaState, length: number): string {
  if (state.tipo === 'concluida') return 'Sua novena terminou. Deus seja louvado'
  if (state.tipo !== 'hoje') return 'Sua novena'
  return state.rezada ? `Sua novena · ${ordinalOf(state.dia)} dia rezado` : `Sua novena · ${ordinalOf(state.dia)} dia de ${length}`
}
