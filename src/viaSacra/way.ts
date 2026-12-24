import type { CordBead } from '../rosary/cord'
import { cut, prayerLines, SILENCE_LINE, type Draft } from '../rosary/script'
import { ADORATION, CLOSING, CONTRITION, LOVE, PASSAGE } from './prayers'
import { STATIONS } from './stations'
import type { Station, Way, WayStep } from './types'

type Passage = WayStep & { readonly falas: readonly Draft[] }

export const ORDINALS = ['Primeira', 'Segunda', 'Terceira', 'Quarta', 'Quinta', 'Sexta', 'Sétima', 'Oitava', 'Nona', 'Décima', 'Décima primeira', 'Décima segunda', 'Décima terceira', 'Décima quarta'] as const
export const CLOSING_PLACE = STATIONS.length + 1

const together = (text: string) => cut(text, { tipo: 'oracao', parte: 'juntos' })

function prayer(prayerId: string, titulo: string, estacao: number): Passage {
  return { titulo, estacao, falas: prayerLines(prayerId, 1) }
}

function commonPrayers(estacao: number): readonly Passage[] {
  return [prayer('pai-nosso', 'Pai-Nosso', estacao), prayer('ave-maria', 'Ave-Maria', estacao), prayer('gloria-ao-pai', 'Glória ao Pai', estacao)]
}

function station({ titulo, considerai, oracao }: Station, index: number, isShort: boolean): readonly Passage[] {
  const estacao = index + 1
  return [
    {
      titulo: `${ORDINALS[index]} estação`,
      estacao,
      abre: true,
      falas: [
        { tipo: 'anuncio', parte: 'juntos', texto: `${ORDINALS[index]} estação` },
        { tipo: 'titulo', parte: 'juntos', texto: titulo },
        ...cut(ADORATION.puxa, { tipo: 'oracao', parte: 'puxa' }),
        ...cut(ADORATION.responde, { tipo: 'oracao', parte: 'responde' }),
      ],
    },
    { titulo: 'Meditação', estacao, falas: [...cut(considerai, { tipo: 'meditacao', parte: 'juntos' }), SILENCE_LINE] },
    { titulo: 'Oração', estacao, falas: together(oracao) },
    { titulo: 'Eu vos amo', estacao, falas: together(LOVE) },
    ...(isShort ? [] : commonPrayers(estacao)),
    ...(estacao < STATIONS.length ? [{ titulo: 'A caminho', estacao, falas: together(PASSAGE) }] : []),
  ]
}

function passages(isShort: boolean): readonly Passage[] {
  return [
    prayer('sinal-da-cruz', 'Sinal da cruz', 0),
    { titulo: 'Ato de contrição', estacao: 0, falas: together(CONTRITION) },
    ...STATIONS.flatMap((item, index) => station(item, index, isShort)),
    ...(isShort ? commonPrayers(CLOSING_PLACE) : []),
    { titulo: 'Oração final', estacao: CLOSING_PLACE, falas: together(CLOSING) },
    prayer('sinal-da-cruz', 'Sinal da cruz', CLOSING_PLACE),
  ]
}

export function wayOfTheCross(isShort: boolean): Way {
  const all = passages(isShort)
  return {
    passos: all.map(({ titulo, estacao, abre }) => ({ titulo, estacao, abre })),
    linhas: all.flatMap(({ falas }, passo) => falas.map((fala) => ({ ...fala, passo }))),
  }
}

export function wayPlace({ titulo, estacao, abre }: WayStep): string {
  if (abre) return ''
  return estacao > 0 && estacao < CLOSING_PLACE ? `${estacao}ª estação · ${titulo}` : titulo
}

export function wayCord(passos: readonly WayStep[]): readonly CordBead[] {
  return passos.flatMap(({ abre }, passo) => (abre ? [{ kind: 'estacao' as const, passo }] : []))
}
