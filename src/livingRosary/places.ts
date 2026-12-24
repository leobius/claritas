import { decade, type RosaryStep } from '../content/learn/rosaryWalk'
import { ROSARY_MYSTERIES } from '../prayers'
import type { RosaryMysterySet } from '../prayers/types'

export interface RosaryPlace {
  readonly lugar: number
  readonly nome: string
  readonly por: string
  readonly terco: RosaryMysterySet
  readonly posicao: number
  readonly misterio: RosaryMysterySet['misterios'][number]
}

const CONTINENTS = ['pela África', 'pela América', 'pela Europa', 'pela Oceania', 'pela Ásia'] as const

function kindOf({ nome }: RosaryMysterySet): string {
  return nome.replace('Mistérios ', '').replace(/s$/, '')
}

export const PLACES: readonly RosaryPlace[] = ROSARY_MYSTERIES.flatMap((terco, setIndex) =>
  terco.misterios.map((misterio, posicao) => ({
    lugar: setIndex * terco.misterios.length + posicao + 1,
    nome: `${posicao + 1}º mistério ${kindOf(terco)}`,
    por: CONTINENTS[posicao],
    terco,
    posicao,
    misterio,
  })),
)

export function placeAt(lugar: number): RosaryPlace | undefined {
  return PLACES[lugar - 1]
}

export function placeOf(setId: RosaryMysterySet['id'], posicao: number): RosaryPlace | undefined {
  return PLACES.find((place) => place.terco.id === setId && place.posicao === posicao)
}

export function decadeWalk({ terco, posicao }: RosaryPlace): readonly RosaryStep[] {
  return [
    { bead: 0, prayerId: 'sinal-da-cruz', titulo: 'Sinal da cruz', detalhe: 'Para começar' },
    ...decade(terco, posicao),
    { bead: 0, prayerId: 'sinal-da-cruz', titulo: 'Sinal da cruz', detalhe: 'Para terminar' },
  ]
}
