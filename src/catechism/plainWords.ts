import { splitSource } from '../content/sourceLinks'
import { CUSTOMS } from '../customs'
import { WORDS } from '../glossary'
import type { Page } from '../navigation/routes'
import { QUESTIONS } from '../questions'
import type { CatechismSection } from './outline'

export interface PlainWords {
  readonly title: string
  readonly line: string
  readonly page: Page
}

interface Cited extends PlainWords {
  readonly numbers: readonly number[]
}

const LONGEST_LIST = 4

function numbersIn(source: string): readonly number[] {
  const parts = splitSource(source)
  return parts.flatMap((part, index) => {
    if (part.kind !== 'catecismo') return []
    const [between, last] = [parts[index + 1], parts[index + 2]]
    const isRange = between?.kind === 'text' && between.text === ' a ' && last?.kind === 'catecismo'
    return isRange ? Array.from({ length: Math.max(1, last.number - part.number) }, (_, step) => part.number + step) : [part.number]
  })
}

const numbersCited = (sources: readonly string[]) => [...new Set(sources.flatMap(numbersIn))]

const CITED: readonly Cited[] = [
  ...QUESTIONS.map(({ id, pergunta, curta, fontes }) => ({ title: pergunta, line: curta, page: { kind: 'pergunta', id } as const, numbers: numbersCited(fontes) })),
  ...WORDS.map(({ id, termo, curta, fontes }) => ({ title: termo, line: curta, page: { kind: 'palavra', id } as const, numbers: numbersCited(fontes) })),
  ...CUSTOMS.map(({ id, nome, chamada, fontes }) => ({ title: nome, line: chamada, page: { kind: 'costume', id } as const, numbers: numbersCited(fontes) })),
]

export function plainWordsFor({ from, to }: Pick<CatechismSection, 'from' | 'to'>): readonly PlainWords[] {
  return CITED.map((item) => ({ item, weight: item.numbers.filter((number) => number >= from && number <= to).length }))
    .filter(({ weight }) => weight > 0)
    .toSorted((a, b) => b.weight - a.weight)
    .slice(0, LONGEST_LIST)
    .map(({ item }) => item)
}
