import type { RosaryStep } from '../content/learn/rosaryWalk'
import { prayerById } from '../prayers'
import type { RosaryMystery, RosaryMysterySet } from '../prayers/types'

export const PACES = ['calmo', 'normal', 'ligeiro'] as const

export type Pace = (typeof PACES)[number]

export type LineKind = 'anuncio' | 'titulo' | 'meditacao' | 'silencio' | 'oracao'

export type LinePart = 'puxa' | 'responde' | 'juntos'

export interface Line {
  readonly passo: number
  readonly tipo: LineKind
  readonly parte: LinePart
  readonly texto: string
  readonly clipe?: string
  readonly verso?: number
  readonly lingua?: 'la'
  readonly sentido?: string
}

export interface Script {
  readonly linhas: readonly Line[]
}

export type Draft = Omit<Line, 'passo'>

export interface Wording {
  readonly mystery: (step: RosaryStep, set: RosaryMysterySet, index: number, intention?: string) => readonly Draft[]
  readonly prayer: (prayerId: string, variant: number) => readonly Draft[]
}

const SHORT = 14
const HALF = 18
const COMFORT = 36
const LEFTOVER = 11
const LONG = 50
export const VARIANTS = 3
const SILENCE = 'Um instante com esta cena.'
const SILENCE_MS = 9000
const LINE_MS = 380
const HOLY_NAME_MS = 900
const CHAR_MS = 56
const PACE_RATE: Readonly<Record<Pace, number>> = { calmo: 0.82, normal: 1, ligeiro: 1.22 }

const ANSWER_FROM: Readonly<Record<string, number>> = { 'pai-nosso': 2, 'ave-maria': 2, 'gloria-ao-pai': 1 }
const ONLY_FIRST_LINE = new Set(['sinal-da-cruz'])

export const answersFrom = (prayerId: string): number | undefined => ANSWER_FROM[prayerId]

export const mysteryClip = ({ id }: RosaryMysterySet, index: number): string => `misterio-${id}-${index + 1}`

function breathe(piece: string): readonly string[] {
  if (piece.length <= LONG) return [piece]
  const middle = piece.length / 2
  const breaks = [...piece.matchAll(/ (?=(?:e|que|para|pela|pelo|com|como|dos|das|do|da|de|no|na|em|ao|sem|quando|onde|entre|sobre) )/g)].map(({ index }) => index)
  const best = breaks.filter((at) => at >= HALF && piece.length - at >= HALF).toSorted((a, b) => Math.abs(a - middle) - Math.abs(b - middle))[0]
  return best === undefined ? [piece] : [...breathe(piece.slice(0, best)), ...breathe(piece.slice(best + 1))]
}

const endsThought = (piece: string) => /[.!?;:]$/.test(piece)

function settle(done: readonly string[], piece: string): readonly string[] {
  const last = done.at(-1)
  const opensNext = last !== undefined && endsThought(last) && !endsThought(piece)
  if (last === undefined || (last.length >= SHORT && (piece.length >= LEFTOVER || opensNext))) return [...done, piece]
  const before = done.at(-2)
  const fitsBefore = before !== undefined && `${before} ${last}`.length <= COMFORT && `${last} ${piece}`.length > COMFORT
  return fitsBefore ? [...done.slice(0, -2), `${before} ${last}`, piece] : [...done.slice(0, -1), `${last} ${piece}`]
}

export function phrases(text: string): readonly string[] {
  return text
    .split(/(?<=[,;:.!?])(?<!(?:^|\s)(?:ah!|ai!|oh!|e,))\s+/i)
    .reduce(settle, [])
    .flatMap(breathe)
}

export const SILENCE_LINE: Draft = { tipo: 'silencio', parte: 'juntos', texto: SILENCE }

export const cut = (text: string, line: Omit<Draft, 'texto'>): readonly Draft[] => phrases(text).map((texto) => ({ ...line, texto }))

export function contemplation({ meditacao }: RosaryMystery, clipe: string, intention?: string): readonly Draft[] {
  return [
    ...cut(meditacao, { tipo: 'meditacao', parte: 'juntos', clipe }),
    ...(intention ? cut(intention, { tipo: 'meditacao', parte: 'juntos' }) : []),
    SILENCE_LINE,
  ]
}

function mysteryLines(step: RosaryStep, set: RosaryMysterySet, index: number, intention?: string): readonly Draft[] {
  const clipe = mysteryClip(set, index)
  return [
    { tipo: 'anuncio', parte: 'juntos', texto: step.titulo, clipe },
    { tipo: 'titulo', parte: 'juntos', texto: set.misterios[index].titulo, clipe },
    ...contemplation(set.misterios[index], clipe, intention),
  ]
}

export function prayerLines(prayerId: string, variant: number): readonly Draft[] {
  const texts = prayerById(prayerId)?.texto ?? []
  const answerFrom = answersFrom(prayerId)
  const suffix = prayerId === 'ave-maria' ? `-${variant}` : ''
  return texts.slice(0, ONLY_FIRST_LINE.has(prayerId) ? 1 : undefined).flatMap((text, index) => {
    if (answerFrom === undefined) return cut(text, { tipo: 'oracao', parte: 'juntos', clipe: prayerId, verso: index })
    const parte = index < answerFrom ? 'puxa' : 'responde'
    return cut(text, { tipo: 'oracao', parte, clipe: `${prayerId}-${parte}${suffix}`, verso: index })
  })
}

export const IN_PORTUGUESE: Wording = { mystery: mysteryLines, prayer: prayerLines }

export function rosaryScript(walk: readonly RosaryStep[], set: RosaryMysterySet, intention?: string, wording: Wording = IN_PORTUGUESE): Script {
  const linhas = walk.flatMap((step, passo) => {
    const drafts = !step.prayerId && step.misterio !== undefined ? wording.mystery(step, set, step.misterio, intention) : wording.prayer(step.prayerId, (passo % VARIANTS) + 1)
    return drafts.map((draft) => ({ ...draft, passo }))
  })
  return { linhas }
}

const HOLY_NAME = /[JI]esus\.$/

export function splitHolyName(texto: string): readonly [string, string] {
  const [name = ''] = HOLY_NAME.exec(texto) ?? []
  return [texto.slice(0, texto.length - name.length), name]
}

export function scriptMinutes({ linhas }: Script, pace: Pace): number {
  return Math.max(1, Math.round(linhas.reduce((total, line) => total + lineTime(line, pace), 0) / 60_000))
}

export function lineTime({ tipo, parte, texto }: Line, pace: Pace): number {
  if (tipo === 'silencio') return SILENCE_MS
  const breath = parte === 'puxa' && splitHolyName(texto)[1] ? HOLY_NAME_MS : 0
  const rate = tipo === 'oracao' ? PACE_RATE[pace] : Math.min(1, PACE_RATE[pace])
  return Math.round((LINE_MS + texto.length * CHAR_MS) / rate) + breath
}
