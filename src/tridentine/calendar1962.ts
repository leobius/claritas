import { anchorsFor } from '../liturgy/anchors'
import { addDays, daysBetween, sundayOnOrAfter, utc, weekday } from '../liturgy/dates'
import type { LiturgicalColor } from '../liturgy/types'

// Calendário do Missal de 1962 (rubricas de 1960), calculado por regra. Dá o tempo,
// a cor do tempo, o nome dos domingos e das principais festas móveis, as têmporas e
// as rogações. As festas dos santos, que mudam muito em relação ao calendário atual,
// não entram aqui.

export type Tempo1962 =
  | 'Advento'
  | 'Tempo do Natal'
  | 'Tempo da Epifania'
  | 'Tempo depois da Epifania'
  | 'Tempo da Septuagésima'
  | 'Quaresma'
  | 'Tempo da Paixão'
  | 'Tempo Pascal'
  | 'Tempo depois de Pentecostes'

export interface Day1962 {
  readonly tempo: Tempo1962
  readonly cor: LiturgicalColor
  readonly titulo?: string
  readonly notas: readonly string[]
}

const ORDINAL = ['', '1º', '2º', '3º', '4º', '5º', '6º', '7º', '8º', '9º', '10º', '11º', '12º', '13º', '14º', '15º', '16º', '17º', '18º', '19º', '20º', '21º', '22º', '23º', '24º', '25º', '26º', '27º', '28º']

interface Anchors1962 {
  readonly advent: Date
  readonly septuagesima: Date
  readonly ashWednesday: Date
  readonly passionSunday: Date
  readonly easter: Date
  readonly pentecost: Date
}

function anchors1962(year: number): Anchors1962 {
  const { easter, firstSundayOfAdvent } = anchorsFor(year)
  return {
    advent: firstSundayOfAdvent,
    septuagesima: addDays(easter, -63),
    ashWednesday: addDays(easter, -46),
    passionSunday: addDays(easter, -14),
    easter,
    pentecost: addDays(easter, 49),
  }
}

const EMBER_OFFSETS = [3, 5, 6]

function emberSundays(year: number, a: Anchors1962): readonly Date[] {
  return [
    addDays(a.easter, -42),
    a.pentecost,
    addDays(sundayOnOrAfter(utc(year, 9, 1)), 14),
    addDays(a.advent, 14),
  ]
}

function notesFor(date: Date, a: Anchors1962): readonly string[] {
  const notes: string[] = []
  const isEmber = emberSundays(date.getUTCFullYear(), a).some((sunday) =>
    EMBER_OFFSETS.includes(daysBetween(sunday, date)),
  )
  if (isEmber) notes.push('Dia de Têmporas: jejum e oração pelas estações do ano e pelas ordenações.')
  const fromEaster = daysBetween(a.easter, date)
  if (fromEaster >= 36 && fromEaster <= 38) notes.push('Rogações (Ladainhas Menores): súplicas pelas colheitas, antes da Ascensão.')
  if (date.getUTCMonth() === 3 && date.getUTCDate() === 25 && fromEaster !== 0) {
    notes.push('Ladainhas Maiores: procissão de súplica, no dia de São Marcos.')
  }
  return notes
}

type Partial1962 = Omit<Day1962, 'notas'>

function christmas(date: Date): Partial1962 {
  const month = date.getUTCMonth()
  const day = date.getUTCDate()
  const sunday = weekday(date) === 0
  if (month === 11) {
    return day === 25
      ? { tempo: 'Tempo do Natal', cor: 'branco', titulo: 'Natal do Senhor' }
      : { tempo: 'Tempo do Natal', cor: 'branco', titulo: 'Oitava do Natal' }
  }
  if (day === 1) return { tempo: 'Tempo do Natal', cor: 'branco', titulo: 'Oitava do Natal do Senhor' }
  if (day <= 5) {
    // Santíssimo Nome de Jesus: domingo entre 2 e 5 de janeiro; sem domingo, dia 2.
    const year = date.getUTCFullYear()
    const holyNameDay = [2, 3, 4, 5].find((d) => weekday(utc(year, 1, d)) === 0) ?? 2
    return day === holyNameDay
      ? { tempo: 'Tempo do Natal', cor: 'branco', titulo: 'Santíssimo Nome de Jesus' }
      : { tempo: 'Tempo do Natal', cor: 'branco' }
  }
  if (day === 6) return { tempo: 'Tempo da Epifania', cor: 'branco', titulo: 'Epifania do Senhor' }
  if (sunday) return { tempo: 'Tempo da Epifania', cor: 'branco', titulo: 'Sagrada Família (1º Domingo depois da Epifania)' }
  if (day === 13) return { tempo: 'Tempo da Epifania', cor: 'branco', titulo: 'Comemoração do Batismo do Senhor' }
  return { tempo: 'Tempo da Epifania', cor: 'branco' }
}

function afterEpiphany(date: Date): Partial1962 {
  if (weekday(date) !== 0) return { tempo: 'Tempo depois da Epifania', cor: 'verde' }
  const holyFamily = sundayOnOrAfter(utc(date.getUTCFullYear(), 1, 7))
  const n = daysBetween(holyFamily, date) / 7 + 1
  return { tempo: 'Tempo depois da Epifania', cor: 'verde', titulo: `${ORDINAL[n]} Domingo depois da Epifania` }
}

const PRE_LENT_SUNDAYS = ['Domingo da Septuagésima', 'Domingo da Sexagésima', 'Domingo da Quinquagésima']

function lent(date: Date, a: Anchors1962): Partial1962 {
  const fromEaster = daysBetween(a.easter, date)
  if (date < a.ashWednesday) {
    const index = daysBetween(a.septuagesima, date) / 7
    return { tempo: 'Tempo da Septuagésima', cor: 'roxo', titulo: PRE_LENT_SUNDAYS[index] }
  }
  if (date < a.passionSunday) {
    if (fromEaster === -46) return { tempo: 'Quaresma', cor: 'roxo', titulo: 'Quarta-feira de Cinzas' }
    if (weekday(date) !== 0) return { tempo: 'Quaresma', cor: 'roxo' }
    const n = daysBetween(addDays(a.easter, -42), date) / 7 + 1
    return n === 4
      ? { tempo: 'Quaresma', cor: 'rosa', titulo: '4º Domingo da Quaresma (Laetare)' }
      : { tempo: 'Quaresma', cor: 'roxo', titulo: `${ORDINAL[n]} Domingo da Quaresma` }
  }
  const passion: Readonly<Record<number, string>> = {
    [-14]: '1º Domingo da Paixão',
    [-7]: '2º Domingo da Paixão ou de Ramos',
    [-3]: 'Quinta-feira Santa',
    [-2]: 'Sexta-feira da Paixão e Morte do Senhor',
    [-1]: 'Sábado Santo',
  }
  return { tempo: 'Tempo da Paixão', cor: fromEaster === -2 ? 'preto' : 'roxo', titulo: passion[fromEaster] }
}

function easter(date: Date, a: Anchors1962): Partial1962 {
  const fromEaster = daysBetween(a.easter, date)
  const named: Readonly<Record<number, string>> = {
    0: 'Domingo da Páscoa da Ressurreição',
    7: 'Domingo in Albis (Oitava da Páscoa)',
    39: 'Ascensão do Senhor',
    42: 'Domingo depois da Ascensão',
    49: 'Domingo de Pentecostes',
  }
  if (fromEaster >= 49) {
    return { tempo: 'Tempo Pascal', cor: 'vermelho', titulo: named[fromEaster] ?? 'Oitava de Pentecostes' }
  }
  if (fromEaster < 7) return { tempo: 'Tempo Pascal', cor: 'branco', titulo: named[fromEaster] ?? 'Oitava da Páscoa' }
  const isSunday = weekday(date) === 0
  const titulo = named[fromEaster] ?? (isSunday ? `${ORDINAL[fromEaster / 7]} Domingo depois da Páscoa` : undefined)
  return { tempo: 'Tempo Pascal', cor: 'branco', titulo }
}

function lastSundayOfOctober(year: number): Date {
  return sundayOnOrAfter(utc(year, 10, 25))
}

function afterPentecost(date: Date, a: Anchors1962): Partial1962 {
  const fromPentecost = daysBetween(a.pentecost, date)
  const base = { tempo: 'Tempo depois de Pentecostes', cor: 'verde' } as const
  if (fromPentecost === 7) return { ...base, cor: 'branco', titulo: 'Santíssima Trindade (1º Domingo depois de Pentecostes)' }
  if (fromPentecost === 11) return { ...base, cor: 'branco', titulo: 'Corpus Christi' }
  if (fromPentecost === 19) return { ...base, cor: 'branco', titulo: 'Sagrado Coração de Jesus' }
  if (weekday(date) !== 0) return base
  if (date.getTime() === lastSundayOfOctober(date.getUTCFullYear()).getTime()) {
    return { ...base, cor: 'branco', titulo: 'Cristo Rei' }
  }
  if (daysBetween(date, a.advent) === 7) return { ...base, titulo: 'Último Domingo depois de Pentecostes' }
  return { ...base, titulo: `${ORDINAL[fromPentecost / 7]} Domingo depois de Pentecostes` }
}

function advent(date: Date, a: Anchors1962): Partial1962 {
  if (weekday(date) !== 0) return { tempo: 'Advento', cor: 'roxo' }
  const n = daysBetween(a.advent, date) / 7 + 1
  return n === 3
    ? { tempo: 'Advento', cor: 'rosa', titulo: '3º Domingo do Advento (Gaudete)' }
    : { tempo: 'Advento', cor: 'roxo', titulo: `${ORDINAL[n]} Domingo do Advento` }
}

function partialFor(date: Date, a: Anchors1962): Partial1962 {
  const month = date.getUTCMonth()
  const day = date.getUTCDate()
  if (month === 11 && day >= 25) return christmas(date)
  if (date >= a.advent) return advent(date, a)
  if (month === 0 && day <= 13) return christmas(date)
  if (date < a.septuagesima) return afterEpiphany(date)
  if (date < a.easter) return lent(date, a)
  if (daysBetween(a.easter, date) <= 55) return easter(date, a)
  return afterPentecost(date, a)
}

export function day1962(date: Date): Day1962 {
  const a = anchors1962(date.getUTCFullYear())
  return { ...partialFor(date, a), notas: notesFor(date, a) }
}
