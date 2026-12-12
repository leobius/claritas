export interface Pose {
  readonly hipY: number
  readonly leftThigh: number
  readonly leftKnee: number
  readonly rightThigh: number
  readonly rightKnee: number
  readonly headTilt: number
}

export const CYCLE_SECONDS = 6

const STAND_HIP = 0.92
const KNEEL_HIP = 0.5
const FRONT_THIGH = -Math.PI / 2 * 0.95
const BACK_THIGH = 0.35

function smoothstep(x: number): number {
  const c = Math.min(1, Math.max(0, x))
  return c * c * (3 - 2 * c)
}

export function kneelAmount(seconds: number): number {
  const t = ((seconds % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS
  if (t < 1) return 0
  if (t < 2.2) return smoothstep((t - 1) / 1.2)
  if (t < 3.4) return 1
  if (t < 4.6) return 1 - smoothstep((t - 3.4) / 1.2)
  return 0
}

export function poseAt(amount: number): Pose {
  const k = Math.min(1, Math.max(0, amount))
  return {
    hipY: STAND_HIP + (KNEEL_HIP - STAND_HIP) * k,
    leftThigh: FRONT_THIGH * k,
    leftKnee: -FRONT_THIGH * k,
    rightThigh: BACK_THIGH * k,
    rightKnee: (Math.PI / 2 - BACK_THIGH) * k,
    headTilt: 0.25 * k,
  }
}
