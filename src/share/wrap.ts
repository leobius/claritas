export function wrapText(text: string, maxWidth: number, measure: (line: string) => number): readonly string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean)
  return words.reduce<readonly string[]>((lines, word) => {
    const last = lines[lines.length - 1]
    if (last === undefined) return [word]
    const candidate = `${last} ${word}`
    return measure(candidate) <= maxWidth ? [...lines.slice(0, -1), candidate] : [...lines, word]
  }, [])
}

export function shareText(title: string, lines: readonly string[]): string {
  return [title, ...lines.filter((line) => line.length > 0), 'Missário'].join('\n\n')
}
