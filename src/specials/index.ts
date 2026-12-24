import { daysBetween, fromIsoKey } from '../liturgy/dates'
import type { GuidedPrayer } from '../prayers/data/guiadas'
import { NATAL_E_ANO_NOVO } from './natal'
import type { Period, Special, SpecialNotice } from './types'

export const SPECIALS: readonly Special[] = [NATAL_E_ANO_NOVO]

export interface ActiveSpecial {
  readonly special: Special
  readonly ano: number
  readonly periodo: Period
}

export interface CurrentNotice {
  readonly key: string
  readonly notice: SpecialNotice
  readonly chamada: string
}

export function activeSpecial(todayKey: string, specials: readonly Special[] = SPECIALS): ActiveSpecial | undefined {
  const year = Number(todayKey.slice(0, 4))
  for (const special of specials) {
    for (const ano of [year, year - 1]) {
      const periodo = special.periodo(ano)
      if (todayKey >= periodo.inicio && todayKey <= periodo.fim) return { special, ano, periodo }
    }
  }
  return undefined
}

function countdown(notice: SpecialNotice, ano: number, todayKey: string): string {
  if (!notice.contagem) return notice.chamada
  const days = daysBetween(fromIsoKey(todayKey), fromIsoKey(notice.contagem.ate(ano)))
  if (days < 0) return notice.chamada
  if (days === 0) return notice.contagem.hoje
  return days === 1 ? `Falta 1 dia para ${notice.contagem.evento}` : `Faltam ${days} dias para ${notice.contagem.evento}`
}

export function currentNotice(active: ActiveSpecial, todayKey: string): CurrentNotice | undefined {
  const notice = active.special.avisos.findLast((item) => item.desde(active.ano) <= todayKey)
  return notice && { key: `${active.special.id}:${active.ano}:${notice.id}`, notice, chamada: countdown(notice, active.ano, todayKey) }
}

export interface SpecialNow {
  readonly guiada: GuidedPrayer
  readonly texto: string
}

export function specialNow(todayKey: string, hour: number): SpecialNow | undefined {
  const active = activeSpecial(todayKey)
  const now = `${todayKey}T${String(hour).padStart(2, '0')}`
  const moment = active?.special.momentos.find(({ de, ate }) => now >= de(active.ano) && now < ate(active.ano))
  const guiada = moment && specialGuidedPrayer(moment.guiadaId)
  return moment && guiada && { guiada, texto: moment.texto }
}

export function specialById(id: string): Special | undefined {
  return SPECIALS.find((special) => special.id === id)
}

export function recordedClip(text: string): string | undefined {
  return SPECIALS.flatMap(({ gravacoes }) => Object.entries(gravacoes)).find(([, texto]) => texto === text)?.[0]
}

export function specialGuidedPrayer(id: string): GuidedPrayer | undefined {
  return SPECIALS.flatMap((special) => special.guiadas).find((guided) => guided.id === id)
}
