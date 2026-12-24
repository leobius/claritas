import type { CordBead } from '../rosary/cord'
import { cut, prayerLines, SILENCE_LINE, VARIANTS, type Draft } from '../rosary/script'
import { ADORATION, CLOSING, CONTRITION, LOVE, PASSAGE } from './prayers'
import { STATIONS } from './stations'
import type { Station, Way, WayStep } from './types'

type Passage = WayStep & { readonly falas: readonly Draft[] }

export const ORDINALS = ['Primeira', 'Segunda', 'Terceira', 'Quarta', 'Quinta', 'Sexta', 'Sétima', 'Oitava', 'Nona', 'Décima', 'Décima primeira', 'Décima segunda', 'Décima terceira', 'Décima quarta'] as const
export const CLOSING_PLACE = STATIONS.length + 1

const together = (text: string, clipe: string) => cut(text, { tipo: 'oracao', parte: 'juntos', clipe })
const variantOf = (estacao: number) => (estacao % VARIANTS) + 1

function prayer(prayerId: string, titulo: string, estacao: number): Passage {
  return { titulo, estacao, falas: prayerLines(prayerId, variantOf(estacao)) }
}

function commonPrayers(estacao: number): readonly Passage[] {
  return [prayer('pai-nosso', 'Pai-Nosso', estacao), prayer('ave-maria', 'Ave-Maria', estacao), prayer('gloria-ao-pai', 'Glória ao Pai', estacao)]
}

function station({ titulo, considerai, oracao }: Station, index: number, isShort: boolean): readonly Passage[] {
  const estacao = index + 1
  const clipe = `via-sacra-${estacao}`
  return [
    {
      titulo: `${ORDINALS[index]} estação`,
      estacao,
      abre: true,
      falas: [
        { tipo: 'anuncio', parte: 'juntos', texto: `${ORDINALS[index]} estação`, clipe },
        { tipo: 'titulo', parte: 'juntos', texto: titulo, clipe },
        ...cut(ADORATION.puxa, { tipo: 'oracao', parte: 'puxa', clipe: 'via-sacra-adoramos' }),
        ...cut(ADORATION.responde, { tipo: 'oracao', parte: 'responde', clipe: 'via-sacra-adoramos-responde' }),
      ],
    },
    { titulo: 'Meditação', estacao, falas: [...cut(considerai, { tipo: 'meditacao', parte: 'juntos', clipe: `${clipe}-meditacao` }), SILENCE_LINE] },
    { titulo: 'Oração', estacao, falas: together(oracao, `${clipe}-oracao`) },
    { titulo: 'Eu vos amo', estacao, falas: together(LOVE, `via-sacra-eu-vos-amo-ela-${variantOf(estacao)}`) },
    ...(isShort ? [] : commonPrayers(estacao)),
    ...(estacao < STATIONS.length ? [{ titulo: 'A caminho', estacao, falas: together(PASSAGE, 'via-sacra-estrofe-ela') }] : []),
  ]
}

function passages(isShort: boolean): readonly Passage[] {
  return [
    prayer('sinal-da-cruz', 'Sinal da cruz', 0),
    { titulo: 'Ato de contrição', estacao: 0, falas: together(CONTRITION, 'via-sacra-contricao') },
    ...STATIONS.flatMap((item, index) => station(item, index, isShort)),
    ...(isShort ? commonPrayers(CLOSING_PLACE) : []),
    { titulo: 'Oração final', estacao: CLOSING_PLACE, falas: together(CLOSING, 'via-sacra-fim') },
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
