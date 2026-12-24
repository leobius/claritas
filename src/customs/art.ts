import type { CustomArt } from './types'

export const CUSTOM_ART: Readonly<Record<string, CustomArt>> = {}

export function customArt(id: string): CustomArt | undefined {
  return CUSTOM_ART[id]
}

export function customFocus({ foco: [x, y] }: CustomArt): string {
  return `${x}% ${y}%`
}
