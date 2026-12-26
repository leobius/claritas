import { customById } from '../customs'
import type { Page } from '../navigation/routes'
import { prayerById } from '../prayers'

type Living = { readonly oracao: string } | { readonly costume: string }

export const LIVING: Readonly<Record<string, Living>> = {
  ladainha: { oracao: 'ladainha-de-nossa-senhora' },
  angelus: { oracao: 'angelus' },
  escapulario: { costume: 'escapulario-do-carmo' },
  sacramental: { costume: 'agua-benta' },
  cmb: { costume: 'bencao-das-casas-na-epifania' },
  abstinencia: { costume: 'sexta-feira-sem-carne' },
  'corpus-christi': { costume: 'tapetes-de-corpus-christi' },
  pentecostes: { costume: 'festa-do-divino' },
}

export interface WordLink {
  readonly titulo: string
  readonly page: Page
}

export function livingLink(wordId: string): WordLink | undefined {
  const living = LIVING[wordId]
  if (!living) return undefined
  if ('oracao' in living) {
    const prayer = prayerById(living.oracao)
    return prayer && { titulo: prayer.titulo, page: { kind: 'oracao', id: prayer.id } }
  }
  const custom = customById(living.costume)
  return custom && { titulo: custom.nome, page: { kind: 'costume', id: custom.id } }
}
