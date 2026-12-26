import type { Comment, Intention } from '../cloud/contract'
import { daysBetween, fromIsoKey, todayKey as dayKey } from '../liturgy/dates'

export const NO_NAME = 'Alguém'

function daysUntil(from: string, to: string): number {
  return daysBetween(fromIsoKey(from), fromIsoKey(to))
}

export function commenterOf({ autor, meu }: Comment): string {
  return meu ? 'Você' : (autor?.nome ?? 'Quem pediu')
}

export function askedWhen(date: string, todayKey: string): string {
  const days = daysUntil(dayKey(new Date(date)), todayKey)
  if (days <= 0) return 'Hoje'
  return days === 1 ? 'Ontem' : `Há ${days} dias`
}

export function endsWhen({ acabaEm }: Intention, todayKey: string): string {
  const days = daysUntil(todayKey, dayKey(new Date(acabaEm)))
  if (days <= 0) return 'Some hoje'
  return days === 1 ? 'Some amanhã' : `Some em ${days} dias`
}

export function authorOf({ autor, minha }: Intention): string {
  if (!minha) return autor?.nome ?? NO_NAME
  return autor ? 'Seu pedido' : 'Seu pedido, sem nome'
}

export function countsFor({ oracoes, coracoes }: Intention): string {
  const prayed = oracoes > 0 && (oracoes === 1 ? '1 pessoa rezou por você' : `${oracoes} pessoas rezaram por você`)
  const loved = coracoes > 0 && (coracoes === 1 ? '1 coração' : `${coracoes} corações`)
  return [prayed, loved].filter(Boolean).join(' e ')
}

export function hasOthersPraying({ oracoes, minhas }: Intention): boolean {
  return oracoes > (minhas.includes('rezei') ? 1 : 0)
}

export function commentsLabel({ comentarios, minha }: Intention): string {
  if (!minha) return 'Ler os comentários'
  return comentarios === 1 ? 'Ler 1 comentário' : `Ler ${comentarios} comentários`
}
