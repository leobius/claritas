import { wrapText } from './wrap'

interface FitOptions {
  readonly width: number
  readonly sizes: readonly number[]
  readonly maxLines: number
  readonly measure: (size: number) => (line: string) => number
}

export interface FittedText {
  readonly size: number
  readonly lines: readonly string[]
}

export function fitText(text: string, { width, sizes, maxLines, measure }: FitOptions): FittedText {
  const tries = sizes.map((size): FittedText => ({ size, lines: wrapText(text, width, measure(size)) }))
  return tries.find((fitted) => fitted.lines.length <= maxLines) ?? tries[tries.length - 1]
}
