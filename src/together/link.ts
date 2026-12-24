import { isPlace } from '../storage/livingRosary'
import { cleanName } from '../storage/preferences'
import { isDayKey, isHour } from './when'
import type { Gathering } from './types'

export const TOGETHER_URL = 'https://leobius.com.br/claritas/junto'
export const REASON_MAX = 120

const CODE = /^[a-z0-9]+(-[a-z0-9]+)*$/

export function cleanReason(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, REASON_MAX).trim()
}

function fieldsOf(gathering: Gathering): Readonly<Record<string, string>> {
  const { tipo: t, de: n } = gathering
  if (gathering.tipo === 'rosario') return { t, g: gathering.grupo, l: String(gathering.lugar), n }
  if (gathering.tipo === 'novena') return { t, o: gathering.novena, d: gathering.inicio, n }
  if (gathering.tipo === 'terco') return { t, d: gathering.dia, h: gathering.hora, n }
  if (gathering.tipo === 'missa') return { t, i: gathering.igreja, d: gathering.dia, h: gathering.hora, n }
  return { t, m: gathering.motivo, n }
}

export function linkFor(gathering: Gathering): string {
  const filled = Object.entries(fieldsOf(gathering)).filter(([, value]) => value !== '')
  return `${TOGETHER_URL}#${new URLSearchParams(filled)}`
}

function addressOf(link: string): URL | undefined {
  try {
    return new URL(link)
  } catch {
    return undefined
  }
}

function fragmentOf(link: string): URLSearchParams | undefined {
  const url = addressOf(link)
  if (!url) return undefined
  const isOurs = `${url.origin}${url.pathname.replace(/\/$/, '')}` === TOGETHER_URL
  return isOurs ? new URLSearchParams(url.hash.slice(1)) : undefined
}

export function linkInside(message: string): string {
  return message.split(/\s+/).find((word) => word.startsWith(TOGETHER_URL)) ?? ''
}

export function gatheringFrom(link: string): Gathering | undefined {
  const fields = fragmentOf(link)
  if (!fields) return undefined
  const read = (key: string) => fields.get(key) ?? ''
  const [tipo, dia, hora, novena, igreja] = [read('t'), read('d'), read('h'), read('o'), read('i')]
  const de = cleanName(read('n'))
  const motivo = cleanReason(read('m'))
  const lugar = Number(read('l'))
  if (tipo === 'rosario' && isPlace(lugar)) return { tipo, grupo: cleanName(read('g')), lugar, de }
  if (tipo === 'novena' && CODE.test(novena) && isDayKey(dia)) return { tipo, novena, inicio: dia, de }
  if (tipo === 'terco' && isDayKey(dia) && isHour(hora)) return { tipo, dia, hora, de }
  if (tipo === 'missa' && (igreja === '' || CODE.test(igreja)) && isDayKey(dia) && isHour(hora)) return { tipo, igreja, dia, hora, de }
  if (tipo === 'pedido' && motivo !== '') return { tipo, motivo, de }
  return undefined
}
