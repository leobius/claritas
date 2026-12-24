import { ANO } from './data/ano'
import { CASA } from './data/casa'
import { DIA_A_DIA } from './data/dia-a-dia'
import { MAIO_JUNHO } from './data/maio-junho'
import { NATAL } from './data/natal'
import { SEMANA_SANTA } from './data/semana-santa'
import type { Custom, CustomChapter, CustomText } from './types'

interface Chapter {
  readonly id: CustomChapter
  readonly titulo: string
  readonly costumes: readonly CustomText[]
}

export const CHAPTERS: readonly Chapter[] = [
  { id: 'dia-a-dia', titulo: 'No dia a dia', costumes: DIA_A_DIA },
  { id: 'casa', titulo: 'Na casa e na família', costumes: CASA },
  { id: 'natal', titulo: 'Natal e Reis', costumes: NATAL },
  { id: 'semana-santa', titulo: 'Quaresma e Semana Santa', costumes: SEMANA_SANTA },
  { id: 'maio-junho', titulo: 'Maio e junho', costumes: MAIO_JUNHO },
  { id: 'ano', titulo: 'Outras festas do ano', costumes: ANO },
]

export const CUSTOMS: readonly Custom[] = CHAPTERS.flatMap(({ id, costumes }) => costumes.map((custom) => ({ ...custom, capitulo: id })))

export function customById(id: string): Custom | undefined {
  return CUSTOMS.find((custom) => custom.id === id)
}
