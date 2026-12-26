import { ordinalOf } from './ordinal'
import type { CordBead } from '../rosary/cord'
import type { ReadingGuide } from '../rosary/guide'
import { prayerById } from '../prayers'
import { cut, prayerLines, VARIANTS, type Draft } from '../rosary/script'
import type { Novena, NovenaArt, NovenaStep } from './types'

interface Passage {
  readonly titulo: string
  readonly lugar: string
  readonly parte: number
  readonly arte: NovenaArt
  readonly conta?: number
  readonly falas: readonly Draft[]
}

const GLORY = 'gloria-ao-pai'
const DECADE = 10

const knownTitle = (id: string) => prayerById(id)?.titulo.replace(/ \(.*\)$/, '') ?? ''

function spoken(text: string): readonly Draft[] {
  const instruction = text.match(/^\((.+)\)$/)?.[1]
  if (instruction) return [{ tipo: 'silencio', parte: 'juntos', texto: instruction }]
  return text.split('\n').flatMap((verse) => cut(verse, { tipo: 'oracao', parte: 'juntos' }))
}

function repeated(step: Extract<NovenaStep, { tipo: 'conhecida' }>, parte: number, arte: NovenaArt): readonly Passage[] {
  const { oracao, seguidas = [], vezes = 1, entre } = step
  const titulo = knownTitle(oracao)
  return Array.from({ length: vezes }, (_, index) => ({
    titulo,
    lugar: vezes > 1 ? `${titulo} · ${index + 1} de ${vezes}` : titulo,
    parte,
    arte,
    conta: vezes > 1 ? index + 1 : undefined,
    falas: [...[oracao, ...seguidas].flatMap((id) => prayerLines(id, (index % VARIANTS) + 1)), ...(entre ? spoken(entre) : [])],
  }))
}

function chaplet({ titulo, grande, pequena, dezenas }: Extract<NovenaStep, { tipo: 'terco' }>, parte: number, arte: NovenaArt): readonly Passage[] {
  return Array.from({ length: dezenas }, (_, decade) => {
    const inDecade = { titulo, parte: parte + decade / DECADE, arte }
    const small = Array.from({ length: DECADE }, (_, index): Passage => ({ ...inDecade, lugar: `${titulo} · ${index + 1} de ${DECADE}`, conta: index + 1, falas: spoken(pequena) }))
    return [{ ...inDecade, lugar: `${titulo} · ${decade + 1}ª dezena`, falas: spoken(grande) }, ...small]
  }).flat()
}

function passagesOf(novena: Novena, day: number): readonly Passage[] {
  return novena.passos.flatMap((step, parte): readonly Passage[] => {
    const arte = step.arte ?? 'capa'
    if (step.tipo === 'conhecida') return repeated(step, parte, arte)
    if (step.tipo === 'terco') return chaplet(step, parte, arte)
    if (step.tipo === 'pedido') return [{ titulo: 'O seu pedido', lugar: 'O seu pedido', parte, arte, falas: [{ tipo: 'silencio', parte: 'juntos', texto: step.texto }, { tipo: 'silencio', parte: 'juntos', texto: 'Fique um instante em silêncio.' }] }]
    if (step.tipo === 'oracao') return [{ titulo: step.titulo, lugar: step.titulo, parte, arte, falas: step.texto.flatMap(spoken) }]
    const today = novena.porDia?.[day - 1]
    if (!today) return []
    return [
      {
        titulo: today.titulo,
        lugar: `${ordinalOf(day)} dia`,
        parte,
        arte,
        falas: [{ tipo: 'titulo', parte: 'juntos', texto: today.titulo }, ...today.texto.flatMap((text) => cut(text, { tipo: 'meditacao', parte: 'juntos' }))],
      },
    ]
  })
}

function cordOf(passages: readonly Passage[]): readonly CordBead[] {
  const hasCount = passages.some(({ conta }) => conta)
  return passages.map(({ conta }, passo) => ({ kind: hasCount && !conta ? 'pequena' : 'simbolo', passo }))
}

export function novenaGuide(novena: Novena, day: number): ReadingGuide {
  const passages = passagesOf(novena, day)
  const first = (step: number) => step === 0 || passages[step - 1].parte !== passages[step].parte
  return {
    linhas: passages.flatMap(({ falas }, passo) => falas.map((fala) => ({ ...fala, passo }))),
    total: passages.length,
    cord: cordOf(passages),
    titleOf: (step) => passages[step].titulo,
    placeOf: (step) => passages[step].lugar,
    partOf: (step) => passages[step].parte,
    artOf: (step) => novena.imagens[passages[step].arte],
    isGlory: (step) => passages[step].titulo === prayerById(GLORY)?.titulo && !passages[step].conta,
    isTurn: first,
  }
}
