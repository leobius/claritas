import type { GuidedPath } from './types'

const WORDS_PER_MINUTE = 170

function wordsIn(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

export function readingMinutes({ abertura, passos, fim }: GuidedPath): number {
  const texts = [abertura, ...passos, fim].flatMap((part) => [part.titulo, part.texto, 'dizer' in part ? part.dizer : undefined, 'nota' in part ? part.nota : undefined])
  const words = texts.reduce((total, text) => total + wordsIn(text ?? ''), 0)
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
