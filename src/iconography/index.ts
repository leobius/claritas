import { SACRED_IMAGES } from './images'
import { SIGN_GROUPS, SIGNS } from './signs'
import type { SacredImage, Sign } from './types'

export { SACRED_IMAGES, SIGN_GROUPS, SIGNS }

export function imagesWith(signs: readonly string[]): readonly SacredImage[] {
  if (signs.length === 0) return []
  return SACRED_IMAGES.filter((image) => signs.every((sign) => image.sinais.includes(sign)))
}

export function signsStillPossible(chosen: readonly string[]): readonly Sign[] {
  if (chosen.length === 0) return SIGNS
  const alive = new Set(imagesWith(chosen).flatMap((image) => image.sinais))
  return SIGNS.filter((sign) => alive.has(sign.id))
}
