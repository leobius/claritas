export const PLATFORM = 0.36
export const ALTAR_TOP = PLATFORM + 0.98
export const STEP_FRONTS = [1.45, 1.8, 2.15] as const
export const STEP_RISE = 0.12
export const SANCTUARY_HALF = 2.7
export const SANCTUARY_END = 6.9
export const NAVE = { halfWidth: 4.4, back: -9.5, front: 2 } as const
export const BAYS = [-7, -5, -3, -1, 1] as const
export const PEW = { inner: 0.74, outer: 3.35 } as const
export const ALTAR = { half: 1.16, front: 2.92, back: 3.68 } as const
export const WINDOW = { x: 4.4, bottom: 3.75, top: 5.69 } as const
export const PEW_ROWS = [-9, -8.05, -7.1, -6.15, -5.2, -4.25, -3.3, -2.35] as const
export const SUN_FROM = { x: 5.2, y: 3.55, z: -1.6 } as const

export const CONFESSIONAL = {
  priest: { x: 1.98, z: -0.9 },
  penitent: { x: 0.92, z: -0.9 },
  screenX: 1.4,
  kneelerTop: 0.16,
  seatTop: 0.45,
} as const

export function floorAt(z: number): number {
  return STEP_FRONTS.filter((front) => z >= front).length * STEP_RISE
}
