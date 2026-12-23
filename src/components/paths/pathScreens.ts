import type { GuidedPath, PathScene, PathStep } from '../../paths/types'

export type PathView = PathStep & { readonly cena: PathScene; readonly tipo: 'abertura' | 'passo' | 'fim' }

export function pathViews({ abertura, passos, fim }: GuidedPath): readonly PathView[] {
  const steps = passos.reduce<readonly PathView[]>((views, step) => [...views, { ...step, tipo: 'passo', cena: step.cena ?? views.at(-1)?.cena ?? abertura.cena }], [{ ...abertura, tipo: 'abertura' }])
  return [...steps, { titulo: fim.titulo, texto: fim.texto, tipo: 'fim', cena: steps.at(-1)?.cena ?? abertura.cena }]
}
