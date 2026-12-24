export function wrapText(text: string, maxWidth: number, measure: (line: string) => number): readonly string[] {
  const words = text.replace(/[^\S\u00a0]+/g, ' ').trim().split(' ').filter(Boolean)
  return words.reduce<readonly string[]>((lines, word) => {
    const last = lines[lines.length - 1]
    if (last === undefined) return [word]
    const candidate = `${last} ${word}`
    return measure(candidate) <= maxWidth ? [...lines.slice(0, -1), candidate] : [...lines, word]
  }, [])
}

const NARROWEST = 0.7
const STEP = 0.03

export function balanceText(text: string, maxWidth: number, measure: (line: string) => number): readonly string[] {
  const natural = wrapText(text, maxWidth, measure)
  const tries = Array.from({ length: Math.round((1 - NARROWEST) / STEP) }, (_, index) => maxWidth * (NARROWEST + index * STEP))
  const balanced = tries.map((width) => ({ width, lines: wrapText(text, width, measure) })).find(({ width, lines }) => lines.length === natural.length && lines.every((line) => measure(line) <= width))
  return balanced?.lines ?? natural
}

export function keepReferences(text: string): string {
  return text.replace(/(\p{L}{1,3}) (?=\d+[,.]\d)/gu, '$1\u00a0')
}
