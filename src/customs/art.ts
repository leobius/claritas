import { CUSTOM_ART } from './data/art'
import type { CustomArt } from './types'

export function customArt(id: string): CustomArt | undefined {
  return CUSTOM_ART[id]
}

export function customFocus({ foco: [x, y] }: CustomArt): string {
  return `${x}% ${y}%`
}
