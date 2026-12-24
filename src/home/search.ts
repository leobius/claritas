import { fold } from '../text/fold'

export const normalize = fold

export function matchesQuery(fields: readonly string[], query: string): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true
  const haystack = normalize(fields.join(' '))
  return terms.every((term) => haystack.includes(term))
}
