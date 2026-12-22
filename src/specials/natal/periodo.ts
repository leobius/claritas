import { anchorsFor } from '../../liturgy/anchors'
import { isoKey } from '../../liturgy/dates'
import type { Period } from '../types'

export function christmasPeriod(ano: number): Period {
  const epiphany = epiphanyOf(ano)
  const kingsDay = `${ano + 1}-01-06`
  return { inicio: `${ano}-12-16`, fim: epiphany > kingsDay ? epiphany : kingsDay }
}

export function epiphanyOf(ano: number): string {
  return isoKey(anchorsFor(ano + 1).epiphany)
}
