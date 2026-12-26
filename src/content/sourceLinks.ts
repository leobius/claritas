import { paragraphOf } from '../catechism/units'

export type SourcePart =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'link'; readonly url: string; readonly label: string }
  | { readonly kind: 'catecismo'; readonly number: number }

const URL_PATTERN = /https?:\/\/[^\s)]+[^\s).,;]/g

const CITATION = /Catecismo(?: da Igreja Católica)?, nn?\. (?:(?!https?:)[^;.]|\.(?! [A-ZÀ-Ú]|$|\s*https?:))*/g
const NUMBER = /(?<=[\s-])\d{1,4}(?=[\s,;.:)-]|$)/g

export function siteLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function cutBy(text: string, pattern: RegExp, partsOf: (found: string) => readonly SourcePart[]): readonly SourcePart[] {
  const matches = [...text.matchAll(pattern)]
  const ends = matches.map((match) => match.index + match[0].length)
  const plain = (words: string): readonly SourcePart[] => (words ? [{ kind: 'text', text: words }] : [])
  return [...matches.flatMap((match, index) => [...plain(text.slice(ends[index - 1] ?? 0, match.index)), ...partsOf(match[0])]), ...plain(text.slice(ends.at(-1) ?? 0))]
}

const numberLink = (found: string): readonly SourcePart[] => {
  const number = paragraphOf(found)
  return [number ? { kind: 'catecismo', number } : { kind: 'text', text: found }]
}

function withCatechism(part: SourcePart): readonly SourcePart[] {
  return part.kind === 'text' ? cutBy(part.text, CITATION, (citation) => cutBy(citation, NUMBER, numberLink)) : [part]
}

export function splitSource(source: string): readonly SourcePart[] {
  return splitUrls(source).flatMap(withCatechism)
}

function splitUrls(source: string): readonly SourcePart[] {
  const parts: SourcePart[] = []
  let last = 0
  for (const match of source.matchAll(URL_PATTERN)) {
    const start = match.index ?? 0
    const before = source.slice(last, start)
    if (before.trim()) parts.push({ kind: 'text', text: before })
    parts.push({ kind: 'link', url: match[0], label: siteLabel(match[0]) })
    last = start + match[0].length
  }
  const rest = source.slice(last)
  if (rest.trim()) parts.push({ kind: 'text', text: rest })
  return parts
}
