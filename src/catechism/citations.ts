type StoredCitation = readonly [from: number, to: number, paragraphs: readonly number[]]

export type Citations = Readonly<Record<string, readonly StoredCitation[]>>

export async function loadCitations(): Promise<Citations> {
  return (await import('./citations.json')).default as unknown as Citations
}

export function paragraphsCiting(citations: Citations, chapter: string, verses: readonly number[]): readonly number[] {
  const found = (citations[chapter] ?? []).filter(([from, to]) => verses.some((verse) => verse >= from && verse <= to))
  return [...new Set(found.flatMap(([, , paragraphs]) => paragraphs))]
}
