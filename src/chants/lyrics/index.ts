import type { ChantLyrics } from './types'

const MODULES = import.meta.glob<{ readonly default: ChantLyrics }>('./data/*.ts', { eager: true })

export const LYRICS: readonly ChantLyrics[] = Object.values(MODULES).map((module) => module.default)

export function lyricsFor(slug: string): ChantLyrics | undefined {
  return LYRICS.find((lyrics) => lyrics.slug === slug)
}
