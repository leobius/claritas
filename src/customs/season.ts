import { daysBetween, easterSunday, fromIsoKey } from '../liturgy/dates'
import { CUSTOMS } from './index'
import type { Custom } from './types'

type MonthDay = readonly [month: number, day: number]

type Season =
  | { readonly tipo: 'data'; readonly de: MonthDay; readonly ate: MonthDay }
  | { readonly tipo: 'pascoa'; readonly de: number; readonly ate: number }

const onDates = (de: MonthDay, ate: MonthDay): Season => ({ tipo: 'data', de, ate })
const aroundEaster = (de: number, ate: number): Season => ({ tipo: 'pascoa', de, ate })

export const SEASONS: Readonly<Record<string, Season>> = {
  'montar-o-presepio': onDates([11, 29], [1, 6]),
  'missa-do-galo': onDates([12, 15], [12, 24]),
  'pastoril-e-lapinha': onDates([12, 8], [1, 6]),
  'folia-de-reis': onDates([12, 24], [1, 6]),
  'bencao-das-casas-na-epifania': onDates([12, 29], [1, 8]),
  'sao-bras': onDates([1, 27], [2, 3]),
  'vela-benta': onDates([1, 25], [2, 2]),
  'quarenta-horas': aroundEaster(-56, -47),
  'encomendacao-das-almas': aroundEaster(-46, -3),
  'sexta-feira-sem-carne': aroundEaster(-46, -2),
  'procissao-dos-passos-e-do-encontro': aroundEaster(-21, -2),
  'ramos-bentos-em-casa': aroundEaster(-12, -7),
  'procissao-do-fogareu': aroundEaster(-7, -3),
  'oficio-de-trevas': aroundEaster(-7, -2),
  'visita-as-sete-igrejas': aroundEaster(-7, -2),
  'malhacao-do-judas': aroundEaster(-4, 0),
  'mes-de-maria': onDates([4, 28], [5, 31]),
  'coroacao-de-nossa-senhora': onDates([5, 15], [5, 31]),
  'festa-do-divino': aroundEaster(36, 49),
  'tapetes-de-corpus-christi': aroundEaster(50, 60),
  'entronizacao-do-sagrado-coracao': aroundEaster(61, 68),
  'trezena-de-santo-antonio': onDates([5, 30], [6, 13]),
  'pao-de-santo-antonio': onDates([6, 6], [6, 13]),
  'fogueira-e-mastro-de-sao-joao': onDates([6, 14], [6, 24]),
  'festa-junina-e-quadrilha': onDates([6, 1], [6, 30]),
  'escapulario-do-carmo': onDates([7, 7], [7, 16]),
  'quaresma-de-sao-miguel': onDates([8, 12], [9, 29]),
  'cirio-de-nazare': onDates([9, 28], [10, 14]),
  'visita-ao-cemiterio-em-finados': onDates([10, 26], [11, 8]),
  'oficio-da-imaculada': onDates([11, 29], [12, 8]),
}

const order = ([month, day]: MonthDay): number => month * 100 + day

function daysLeft(season: Season, today: Date): number | undefined {
  if (season.tipo === 'pascoa') {
    const fromEaster = daysBetween(easterSunday(today.getUTCFullYear()), today)
    return fromEaster >= season.de && fromEaster <= season.ate ? season.ate - fromEaster : undefined
  }
  const now = order([today.getUTCMonth() + 1, today.getUTCDate()])
  const [start, end] = [order(season.de), order(season.ate)]
  const isOpen = start <= end ? now >= start && now <= end : now >= start || now <= end
  if (!isOpen) return undefined
  const endsNextYear = now > end
  const last = new Date(Date.UTC(today.getUTCFullYear() + (endsNextYear ? 1 : 0), season.ate[0] - 1, season.ate[1]))
  return daysBetween(today, last)
}

export function customsOfSeason(todayKey: string): readonly Custom[] {
  const today = fromIsoKey(todayKey)
  return CUSTOMS.flatMap((custom) => {
    const season = SEASONS[custom.id]
    const left = season && daysLeft(season, today)
    return left === undefined ? [] : [{ custom, left }]
  })
    .toSorted((a, b) => a.left - b.left)
    .map(({ custom }) => custom)
}
