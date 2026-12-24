import type { GuidedPrayer, GuidedStep } from './data/guiadas'

export interface TableView {
  readonly step: GuidedStep
  readonly passo: number
  readonly leitura: readonly string[]
  readonly parte: number
  readonly partes: number
}

/** Um parágrafo da leitura por tela: cabe sem rolar, e cada pessoa pode ler um. */
export function tableViews({ passos }: GuidedPrayer): readonly TableView[] {
  return passos.flatMap((step, passo) => {
    const parts = step.leitura?.map((paragraph) => [paragraph]) ?? [[]]
    return parts.map((leitura, parte) => ({ step, passo, leitura, parte, partes: parts.length }))
  })
}

export const childView = (views: readonly TableView[]): number => views.findLastIndex(({ step }) => step.momento === 'menino')

export const readingEnd = (views: readonly TableView[]): number => views.findLastIndex(({ leitura }) => leitura.length > 0)
