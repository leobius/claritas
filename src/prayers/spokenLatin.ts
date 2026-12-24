import { cut } from '../rosary/script'
import { prayerById } from './index'
import { passagesOf, SAME_TEXT, type Passage, type SpokenLine } from './spoken'
import type { Prayer } from './types'

type Choir = 'puxa' | 'responde'

interface Turn {
  readonly quem: Choir
  readonly verso: number
  readonly textos: readonly (readonly [number, string])[]
  readonly saudacao?: true
}

const LABEL = /^(?:Ante|Post): /
const HAIL_MARY = 'Ave Maria...'
const VERSICLES = /(?=\b[VR]\. )|(?=Ave Maria\.\.\.)/
const RESPONSE_FROM: Readonly<Record<string, number>> = { 'pai-nosso': 2, 'ave-maria': 2, 'gloria-ao-pai': 1 }
const SUNG_IN_CHOIRS = new Set(['te-deum', 'veni-creator', 'novena-espirito-santo'])

function choirOf({ id, categoria }: Prayer, verso: number, piece: string): Choir {
  if (piece.startsWith('R. ')) return 'responde'
  if (categoria === 'salmos' || SUNG_IN_CHOIRS.has(id)) return verso % 2 === 0 ? 'puxa' : 'responde'
  return verso >= (RESPONSE_FROM[id] ?? Infinity) ? 'responde' : 'puxa'
}

function turnsOf(prayer: Prayer, starts: ReadonlySet<number>): readonly Turn[] {
  const pieces = (prayer.latim ?? []).flatMap((text, verso) => text.replace(LABEL, '').split(VERSICLES).map((piece) => ({ verso, piece: piece.trim() })))
  return pieces.reduce<readonly Turn[]>((turns, { verso, piece }) => {
    if (piece === HAIL_MARY) return [...turns, { quem: 'puxa', verso, textos: [], saudacao: true }]
    const quem = choirOf(prayer, verso, piece)
    const said = [verso, piece.replace(/^[VR]\. /, '')] as const
    const last = turns.at(-1)
    const goesOn = last && !last.saudacao && last.quem === quem && !(starts.has(verso) && last.verso !== verso)
    return goesOn ? [...turns.slice(0, -1), { ...last, textos: [...last.textos, said] }] : [...turns, { quem, verso, textos: [said] }]
  }, [])
}

const clipName = (base: string, quem: Choir, order: number) => ['latim', base, ...(order > 1 ? [order] : []), ...(quem === 'responde' ? [quem] : [])].join('-')

function linesOfTurn({ verso: passo, textos }: Turn, clipe: string): readonly SpokenLine[] {
  return textos.flatMap(([verso, texto]) => cut(texto, { tipo: 'oracao', parte: 'juntos', clipe }).map((line) => ({ ...line, passo, verso })))
}

function hailMary(verso: number): readonly SpokenLine[] {
  return linesOf(prayerById('ave-maria') as Prayer, new Set([0])).map((line) => ({ ...line, passo: verso, verso }))
}

function linesOf(prayer: Prayer, starts: ReadonlySet<number>): readonly SpokenLine[] {
  const turns = turnsOf(prayer, starts)
  const spoken = turns.filter(({ saudacao }) => !saudacao)
  const base = SAME_TEXT[prayer.id] ?? prayer.id
  return turns.flatMap((turn) => (turn.saudacao ? hailMary(turn.verso) : linesOfTurn(turn, clipName(base, turn.quem, spoken.indexOf(turn) + 1))))
}

export function latinPassagesOf(prayer: Prayer): readonly (Passage | undefined)[] {
  const passages = passagesOf(prayer)
  if (!prayer.latim) return passages.map(() => undefined)
  const linhas = linesOf(prayer, new Set(passages.map(({ verso }) => verso)))
  return passages.map(({ nome, verso }, index) => {
    const mine = linhas.filter((line) => line.verso >= verso && line.verso < (passages[index + 1]?.verso ?? Infinity))
    return mine.length > 0 ? { nome, verso, linhas: mine } : undefined
  })
}
