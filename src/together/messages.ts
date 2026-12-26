import { fromIsoKey, daysBetween } from '../liturgy/dates'
import { longDate, shortDate } from '../liturgy/labels'
import { placeAt } from '../livingRosary/places'
import { hourLabel } from '../parish/reminders'
import { novenaDays } from '../novenas/length'
import { prayerById } from '../prayers'
import { linkFor } from './link'
import type { Gathering } from './types'

interface Context {
  readonly todayKey: string
  readonly igreja?: string
}

const ONE_O_CLOCK = /^01:/

function atHour(hora: string): string {
  return `${ONE_O_CLOCK.test(hora) ? 'à' : 'às'} ${hourLabel(hora)}`
}

function dayName(dia: string, todayKey: string): string {
  const away = daysBetween(fromIsoKey(todayKey), fromIsoKey(dia))
  if (away === 0) return 'hoje'
  if (away === 1) return 'amanhã'
  return longDate(fromIsoKey(dia)).toLowerCase()
}

export function dayWithHour(dia: string, hora: string, todayKey: string): string {
  return `${dayName(dia, todayKey)}, ${atHour(hora)}`
}

function rosaryLines(grupo: string, lugar: number): readonly string[] {
  const place = placeAt(lugar)
  return [
    `Vem rezar o Rosário Vivo comigo${grupo ? `, no grupo ${grupo}` : ''}?`,
    'São vinte pessoas, e cada uma reza um mistério por dia. Juntas, elas rezam o Rosário inteiro.',
    place ? `O seu é o ${place.nome}: ${place.misterio.titulo}. Um Pai-Nosso, dez Ave-Marias e um Glória, todo dia, onde você estiver.` : '',
  ]
}

function linesFor(gathering: Gathering, { todayKey, igreja }: Context): readonly string[] {
  if (gathering.tipo === 'rosario') return rosaryLines(gathering.grupo, gathering.lugar)
  if (gathering.tipo === 'terco') return [`Vamos rezar o terço juntos? É ${dayWithHour(gathering.dia, gathering.hora, todayKey)}, cada um onde estiver.`]
  if (gathering.tipo === 'pedido') return [`Reza por mim? ${gathering.motivo}`]
  if (gathering.tipo === 'missa') {
    const place = igreja ? `, ${igreja}` : ''
    return [`Vou à Missa ${dayWithHour(gathering.dia, gathering.hora, todayKey)}${place}. Quer ir comigo? Eu te espero na porta.`]
  }
  const name = prayerById(gathering.novena)?.titulo ?? 'uma novena'
  return [`Reza comigo? ${name}: são ${novenaDays(gathering.novena)}, uma oração por dia, a partir de ${shortDate(fromIsoKey(gathering.inicio))}.`]
}

export function messageFor(gathering: Gathering, context: Context): string {
  return [...linesFor(gathering, context).filter(Boolean), linkFor(gathering)].join('\n\n')
}
