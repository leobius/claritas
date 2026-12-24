import { cut, prayerLines, type Line } from '../rosary/script'
import type { Speaker } from '../voice/speaker'
import type { Prayer } from './types'

export interface SpokenLine extends Line {
  readonly verso: number
}

export interface Passage {
  readonly nome: string
  readonly verso: number
  readonly linhas: readonly SpokenLine[]
}

interface Turn {
  readonly quem: Speaker
  readonly verso: number
  readonly textos: readonly (readonly [number, string])[]
  readonly saudacao?: true
}

const LABEL = /^(Antes|Depois|Forma breve|Forma completa, com o persignar-se|\d+ de dezembro): /
const REFERENCE = /\s\([1-3]?\s?[A-Z][a-z]+ \d[\d,.\s-]*\)/g
const HAIL_MARY = 'Ave Maria...'
const FROM_THE_ROSARY = new Set(['pai-nosso', 'ave-maria', 'gloria-ao-pai', 'credo-apostolos', 'oracao-de-fatima', 'salve-rainha', 'agradecimento-do-terco'])
export const SAME_TEXT: Readonly<Record<string, string>> = { 'novena-espirito-santo': 'veni-creator' }
const HERS = new Set(['lembrai-vos', 'tota-pulchra', 'santo-anjo', 'alma-de-cristo'])
const ANSWERS = [
  'E ela concebeu do Espírito Santo.',
  'Faça-se em mim segundo a vossa palavra.',
  'E habitou entre nós.',
  'Para que sejamos dignos das promessas de Cristo.',
  'Porque aquele que merecestes trazer em vosso seio, aleluia.',
  'Rogai a Deus por nós, aleluia.',
  'Porque o Senhor ressuscitou verdadeiramente, aleluia.',
  'E renovareis a face da terra.',
]
const DIALOGUE = new RegExp(`(${[...ANSWERS, HAIL_MARY].map((text) => text.replaceAll('.', '\\.')).join('|')})`)

const HYMNS_IN_CHOIRS = new Set(['veni-creator', 'novena-espirito-santo'])
const isInChoirs = ({ id, categoria }: Prayer) => categoria === 'salmos' || HYMNS_IN_CHOIRS.has(id)

function speakerFor(prayer: Prayer, verso: number, texto: string): Speaker {
  if (isInChoirs(prayer)) return verso % 2 === 0 ? 'ele' : 'ela'
  return HERS.has(prayer.id) || ANSWERS.includes(texto) ? 'ela' : 'ele'
}

function turnsOf(prayer: Prayer): readonly Turn[] {
  const pieces = prayer.texto.flatMap((text, verso) =>
    text
      .replace(LABEL, '')
      .split(DIALOGUE)
      .map((piece) => piece.trim())
      .filter(Boolean)
      .map((piece) => ({ verso, piece })),
  )
  return pieces.reduce<readonly Turn[]>((turns, { verso, piece }) => {
    if (piece === HAIL_MARY) return [...turns, { quem: 'ele', verso, textos: [], saudacao: true }]
    const quem = speakerFor(prayer, verso, piece)
    const last = turns.at(-1)
    const isNew = !last || last.saudacao || last.quem !== quem || LABEL.test(prayer.texto[verso])
    return isNew ? [...turns, { quem, verso, textos: [[verso, piece]] }] : [...turns.slice(0, -1), { ...last, textos: [...last.textos, [verso, piece]] }]
  }, [])
}

const clipName = (base: string, quem: Speaker, order: number) => [base, ...(order > 1 ? [order] : []), ...(quem === 'ela' ? ['ela'] : [])].join('-')

function hailMary(verso: number, order: number): readonly SpokenLine[] {
  return prayerLines('ave-maria', order).map((line) => ({ ...line, passo: verso, verso }))
}

function linesOf(prayer: Prayer): readonly SpokenLine[] {
  if (FROM_THE_ROSARY.has(prayer.id)) return prayerLines(prayer.id, 1).map((line) => ({ ...line, passo: 0, verso: line.verso ?? 0 }))
  const base = SAME_TEXT[prayer.id] ?? prayer.id
  const turns = turnsOf(prayer)
  const spoken = turns.filter(({ saudacao }) => !saudacao)
  const hails = turns.filter(({ saudacao }) => saudacao)
  return turns.flatMap((turn) => {
    if (turn.saudacao) return hailMary(turn.verso, hails.indexOf(turn) + 1)
    const clipe = clipName(base, turn.quem, spoken.indexOf(turn) + 1)
    return turn.textos.flatMap(([verso, texto]) => cut(texto, { tipo: 'oracao', parte: 'juntos', clipe }).map((line) => ({ ...line, passo: turn.verso, verso })))
  })
}

export function passagesOf(prayer: Prayer): readonly Passage[] {
  const starts = prayer.texto.flatMap((text, verso) => (verso === 0 || LABEL.test(text) ? [verso] : []))
  const linhas = linesOf(prayer)
  return starts.map((verso, index) => ({
    nome: LABEL.exec(prayer.texto[verso])?.[1] ?? '',
    verso,
    linhas: linhas.filter((line) => line.verso >= verso && line.verso < (starts[index + 1] ?? Infinity)),
  }))
}

export function spokenTexts(texts: readonly string[], clipOfText: (text: string) => string | undefined): Passage | undefined {
  const clips = texts.map(clipOfText)
  if (texts.length === 0 || clips.some((clipe) => clipe === undefined)) return undefined
  return { nome: '', verso: 0, linhas: texts.flatMap((text, verso) => cut(text, { tipo: 'oracao', parte: 'juntos', clipe: clips[verso] }).map((line) => ({ ...line, passo: verso, verso }))) }
}

export function spokenStep(guidedId: string, index: number, texto: string, quem: Speaker): Passage {
  const clipe = clipName(`guiada-${guidedId}`, quem, index + 1)
  const linhas = cut(texto.replace(REFERENCE, ''), { tipo: 'oracao', parte: 'juntos', clipe }).map((line) => ({ ...line, passo: 0, verso: 0 }))
  return { nome: '', verso: 0, linhas }
}
