export type SourcePart =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'link'; readonly url: string; readonly label: string }

const URL_PATTERN = /https?:\/\/[^\s)]+[^\s).,;]/g

export function siteLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function splitSource(source: string): readonly SourcePart[] {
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
