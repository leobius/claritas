import { addDays, easterSunday, sundayOnOrAfter, utc } from './dates'

export interface YearAnchors {
  readonly year: number
  readonly epiphany: Date
  readonly baptism: Date
  readonly ordinaryBase: Date
  readonly ashWednesday: Date
  readonly firstSundayOfLent: Date
  readonly palmSunday: Date
  readonly holyThursday: Date
  readonly easter: Date
  readonly pentecost: Date
  readonly firstSundayOfAdvent: Date
  readonly christTheKing: Date
  readonly christmas: Date
}

const cache = new Map<number, YearAnchors>()

function computeAnchors(year: number): YearAnchors {
  const epiphany = sundayOnOrAfter(utc(year, 1, 2))
  const epiphanyDay = epiphany.getUTCDate()
  const baptism = epiphanyDay >= 7 ? addDays(epiphany, 1) : addDays(epiphany, 7)
  const ordinaryBase = epiphanyDay >= 7 ? epiphany : baptism
  const easter = easterSunday(year)
  const firstSundayOfAdvent = sundayOnOrAfter(utc(year, 11, 27))
  return {
    year,
    epiphany,
    baptism,
    ordinaryBase,
    ashWednesday: addDays(easter, -46),
    firstSundayOfLent: addDays(easter, -42),
    palmSunday: addDays(easter, -7),
    holyThursday: addDays(easter, -3),
    easter,
    pentecost: addDays(easter, 49),
    firstSundayOfAdvent,
    christTheKing: addDays(firstSundayOfAdvent, -7),
    christmas: utc(year, 12, 25),
  }
}

export function anchorsFor(year: number): YearAnchors {
  const cached = cache.get(year)
  if (cached) return cached
  const anchors = computeAnchors(year)
  cache.set(year, anchors)
  return anchors
}
