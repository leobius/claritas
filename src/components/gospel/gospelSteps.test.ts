import { describe, expect, it } from 'vitest'
import type { GospelEncounter } from '../../gospel/types'
import { gospelSteps } from './gospelSteps'

const ENCOUNTER: GospelEncounter = {
  id: 'alguem',
  quem: 'Alguém',
  gancho: 'gancho',
  onde: 'onde',
  virada: 'virada',
  cenas: [
    { rotulo: 'primeira', texto: 'cena um' },
    { rotulo: 'segunda', texto: 'cena dois' },
  ],
  palavra: { texto: 'palavra', fonte: 'Lc 19,5' },
  oracao: 'oração',
  gesto: 'gesto',
  imagem: 'imagem',
  referencia: 'Lc 19,1-10',
  situacoes: [],
}

describe('passos de um encontro com Jesus', () => {
  it('vai do gancho ao gesto, com a palavra de Jesus antes da oração', () => {
    const steps = gospelSteps(ENCOUNTER)
    expect(steps.map((step) => step.texto)).toEqual(['gancho', 'cena um', 'cena dois', 'virada', 'palavra', 'oração', 'gesto'])
    expect(steps.map((step) => step.tipo)).toEqual(['gancho', 'cena', 'cena', 'cena', 'palavra', 'oracao', 'fim'])
  })

  it('mostra a citação da palavra e, no fim, onde ler no Evangelho', () => {
    const steps = gospelSteps(ENCOUNTER)
    expect(steps.find((step) => step.tipo === 'palavra')?.fonte).toBe('Lc 19,5')
    expect(steps.at(-1)?.fonte).toBe('No Evangelho: Lc 19,1-10')
  })
})
