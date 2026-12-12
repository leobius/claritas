export interface SearchEntry {
  readonly kind: 'oracao' | 'santo' | 'missa'
  readonly id: string
  readonly title: string
  readonly detail: string
  readonly text: string
}

export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function searchEntries(entries: readonly SearchEntry[], query: string, limit = 8): readonly SearchEntry[] {
  const terms = normalize(query).split(/\s+/).filter((term) => term.length > 1)
  if (terms.length === 0) return []
  const scored = entries.flatMap((entry) => {
    const title = normalize(entry.title)
    const all = `${title} ${normalize(entry.detail)} ${normalize(entry.text)}`
    if (!terms.every((term) => all.includes(term))) return []
    const score = terms.filter((term) => title.includes(term)).length
    return [{ entry, score }]
  })
  return scored.toSorted((a, b) => b.score - a.score).slice(0, limit).map((item) => item.entry)
}

export function matchesQuery(fields: readonly string[], query: string): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true
  const haystack = normalize(fields.join(' '))
  return terms.every((term) => haystack.includes(term))
}
