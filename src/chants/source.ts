import type { Track } from './types'

export function audioBase(address: string | undefined): string {
  if (!address || !URL.canParse(address)) return ''
  return new URL(address).protocol === 'https:' ? address.replace(/\/+$/, '') : ''
}

export const AUDIO_BASE = audioBase(import.meta.env.VITE_AUDIO_URL)

export function sourceOf({ arquivo, naInternet }: Track, base: string = AUDIO_BASE): string {
  return naInternet ? `${base}${arquivo}` : arquivo
}
