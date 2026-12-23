import type { EncounterScene, EncounterStory, SaintQuote } from '../../saints/encontros/types'
import type { Saint } from '../../saints/types'

export type StoryStep =
  | { readonly tipo: 'cena'; readonly cena: EncounterScene }
  | { readonly tipo: 'frase'; readonly frase: SaintQuote }
  | { readonly tipo: 'oracao'; readonly oracao: string }
  | { readonly tipo: 'fim' }

export function storySteps(saint: Pick<Saint, 'oracao'>, story: EncounterStory): readonly StoryStep[] {
  return [
    ...story.cenas.map((cena): StoryStep => ({ tipo: 'cena', cena })),
    ...(story.frase ? [{ tipo: 'frase', frase: story.frase } as const] : []),
    ...(saint.oracao ? [{ tipo: 'oracao', oracao: saint.oracao } as const] : []),
    { tipo: 'fim' },
  ]
}
