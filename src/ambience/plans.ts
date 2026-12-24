import { CHANTS } from '../chants/catalog'
import { chantOfDay } from '../chants/chantOfDay'
import type { LiturgicalColor, LiturgicalDay, Season } from '../liturgy/types'

export interface AmbiencePlan {
  readonly fundo: readonly string[]
  readonly agora?: string
  readonly silencio?: boolean
}

const MARIAN: Readonly<Partial<Record<Season, readonly string[]>>> = {
  advento: ['alma-redemptoris-mater', 'ave-maria'],
  natal: ['alma-redemptoris-mater', 'ave-maria'],
  pascoa: ['regina-caeli', 'ave-maria'],
}
const MARIAN_ALWAYS = ['ave-maria', 'salve-regina'] as const

const SUNG_AT: Readonly<Record<string, string>> = {
  kyrie: 'kyrie-orbis-factor',
  gloria: 'gloria-v',
  comunhao: 'pange-lingua',
  'acao-de-gracas': 'pange-lingua',
}
const SILENT_PARTS: ReadonlySet<string> = new Set(['oracao-eucaristica', 'consagracao', 'doxologia'])

const SUNG_IN: Readonly<Record<LiturgicalColor, string>> = {
  verde: 'kyrie-orbis-factor',
  roxo: 'rorate-caeli',
  rosa: 'veni-veni-emmanuel',
  branco: 'puer-natus-est',
  vermelho: 'veni-sancte-spiritus',
  preto: 'dies-irae',
}

export function dayPlan(day: LiturgicalDay): AmbiencePlan {
  const first = chantOfDay(day, CHANTS)
  const season = CHANTS.filter((chant) => chant.temas.includes(day.season))
  return { fundo: [...new Set([...(first ? [first] : []), ...season].map((chant) => chant.slug))] }
}

export function rosaryPlan(day: LiturgicalDay): AmbiencePlan {
  return { fundo: MARIAN[day.season] ?? MARIAN_ALWAYS }
}

export const WAY_PLAN: AmbiencePlan = { fundo: ['crux-fidelis'] }

export function massPlan(partId: string, day: LiturgicalDay): AmbiencePlan {
  const { fundo } = dayPlan(day)
  if (SILENT_PARTS.has(partId)) return { fundo, silencio: true }
  return SUNG_AT[partId] ? { fundo, agora: SUNG_AT[partId] } : { fundo }
}

export function colorPlan(color: LiturgicalColor, day: LiturgicalDay): AmbiencePlan {
  return { fundo: dayPlan(day).fundo, agora: SUNG_IN[color] }
}
