import type { GospelEncounter } from '../../gospel/types'

export interface GospelStep {
  readonly tipo: 'gancho' | 'cena' | 'palavra' | 'oracao' | 'fim'
  readonly rotulo: string
  readonly texto: string
  readonly fonte?: string
}

export function gospelSteps({ onde, gancho, cenas, virada, palavra, oracao, gesto, referencia }: GospelEncounter): readonly GospelStep[] {
  return [
    { tipo: 'gancho', rotulo: onde, texto: gancho },
    ...cenas.map(({ rotulo, texto }): GospelStep => ({ tipo: 'cena', rotulo, texto })),
    { tipo: 'cena', rotulo: 'O que mudou', texto: virada },
    { tipo: 'palavra', rotulo: 'O que Jesus disse', texto: palavra.texto, fonte: palavra.fonte },
    { tipo: 'oracao', rotulo: 'Se quiser, reze', texto: oracao },
    { tipo: 'fim', rotulo: 'Para levar com você', texto: gesto, fonte: `No Evangelho: ${referencia}` },
  ]
}
