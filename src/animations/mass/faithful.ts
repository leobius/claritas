import { SIGN_OF_CROSS, pathAt, prayingHand, vec, type HandKeys, type Vec3 } from '../body'
import { easeInOut } from '../motion'
import type { HandOverride } from '../pewPoses'
import type { FaithfulGesture } from './stages'

export const GESTURE_DELAY = 0.5
const JOINED_R = prayingHand(-1)
const LEFT_REST = vec(0.02, 0.13, 0.16)
const CROSS_SECONDS = 4.4
const SMALL_CROSS_SECONDS = 4
const STRIKE_SECONDS = 3.6

const SMALL_CROSSES: HandKeys = [
  [0, JOINED_R],
  [0.6, vec(0, 0.655, 0.115)],
  [1.2, vec(0, 0.6, 0.12)],
  [1.7, vec(0, 0.57, 0.125)],
  [2.2, vec(0, 0.51, 0.13)],
  [2.7, vec(0, 0.24, 0.13)],
  [3.3, vec(0, 0.18, 0.14)],
  [SMALL_CROSS_SECONDS, JOINED_R],
]

const PEACE: HandKeys = [
  [0, JOINED_R],
  [0.7, vec(-0.34, 0.2, 0.4)],
  [2.8, vec(-0.34, 0.2, 0.4)],
  [3.5, JOINED_R],
]

function breastStrike(t: number): Vec3 {
  if (t < 0.4 || t > STRIKE_SECONDS) return JOINED_R
  return vec(-0.02, 0.26, 0.15 + 0.1 * Math.abs(Math.sin(((t - 0.4) * Math.PI) / 1.05)))
}

export function faithfulHands(gesture: FaithfulGesture | undefined, seconds: number): HandOverride {
  const t = seconds - GESTURE_DELAY
  if (!gesture || t < 0) return {}
  switch (gesture) {
    case 'cruz':
      return { right: pathAt(SIGN_OF_CROSS, t), left: t < CROSS_SECONDS ? LEFT_REST : undefined }
    case 'evangelho':
      return { right: pathAt(SMALL_CROSSES, t), left: t < SMALL_CROSS_SECONDS ? LEFT_REST : undefined }
    case 'peito':
      return { right: breastStrike(t), left: t < STRIKE_SECONDS ? LEFT_REST : undefined }
    case 'paz':
      return { right: pathAt(PEACE, t) }
    case 'inclina':
      return {}
  }
}

export function faithfulBow(gesture: FaithfulGesture | undefined, seconds: number): { readonly torso: number; readonly head: number } {
  const t = seconds - GESTURE_DELAY
  if (gesture === 'inclina') {
    const bow = easeInOut((t - 0.8) / 0.9) - easeInOut((t - 3) / 0.9)
    return { torso: 0.5 * bow, head: 0.3 * bow }
  }
  if (gesture === 'paz') return { torso: 0, head: 0.22 * (easeInOut((t - 0.7) / 0.4) - easeInOut((t - 2.4) / 0.5)) }
  if (gesture === 'peito') return { torso: 0, head: 0.22 * (easeInOut(t / 0.6) - easeInOut((t - STRIKE_SECONDS) / 0.6)) }
  return { torso: 0, head: 0 }
}
