import type { ArtImage } from '../content/images'
import type { MassPart } from '../missal/types'
import { TRIDENTINE_ART } from './art'
import { CANON, CATECUMENOS, COMUNHAO, FINAIS, OFERTORIO, PE_DO_ALTAR, TRIDENTINE_PARTS } from './missa'

export interface Rite {
  readonly nome: string
  readonly arte: ArtImage
  readonly primeira: number
  readonly partes: readonly MassPart[]
}

const PICTURES: Readonly<Record<string, ArtImage>> = {
  [PE_DO_ALTAR]: TRIDENTINE_ART.pe,
  [CATECUMENOS]: TRIDENTINE_ART.catecumenos,
  [OFERTORIO]: TRIDENTINE_ART.ofertorio,
  [CANON]: TRIDENTINE_ART.canon,
  [COMUNHAO]: TRIDENTINE_ART.comunhao,
  [FINAIS]: TRIDENTINE_ART.finais,
}

export const RITES: readonly Rite[] = Object.entries(PICTURES).map(([nome, arte]) => ({
  nome,
  arte,
  primeira: TRIDENTINE_PARTS.findIndex(({ rito }) => rito === nome),
  partes: TRIDENTINE_PARTS.filter(({ rito }) => rito === nome),
}))

export function riteAt(index: number): Rite {
  return RITES.findLast(({ primeira }) => primeira <= index) ?? RITES[0]
}
