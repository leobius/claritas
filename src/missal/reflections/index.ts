import { passagesOf } from '../readings/passage'

export interface Reflection {
  readonly evangelho: string
  readonly dias?: readonly string[]
  readonly autor: string
  readonly obra: string
  readonly paragrafos: readonly string[]
}

const formsOf = (cell: string) => passagesOf(cell).map(({ book, place }) => `${book} ${place}`)

export function findReflection(reflections: readonly Reflection[], gospel: string, dateKey: string): Reflection | undefined {
  const forms = formsOf(gospel)
  const candidates = reflections.filter(({ evangelho }) => formsOf(evangelho).some((form) => forms.includes(form)))
  return candidates.find(({ dias }) => dias?.includes(dateKey)) ?? candidates[0]
}

export async function loadReflections(): Promise<readonly Reflection[]> {
  return (await import('./reflections.json')).default
}
