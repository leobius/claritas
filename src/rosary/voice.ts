import type { Line, Pace } from './script'

export const VOICES = ['sem', 'junto', 'puxa'] as const

export type VoiceMode = (typeof VOICES)[number]

export interface VoiceClip {
  readonly arquivo: string
  readonly marcas: readonly number[]
  readonly dura: number
}

export const HALF_BREATH_MS = 100
export const PRAYER_BREATH_MS = 560
export const VOICE_RATE: Readonly<Record<Pace, number>> = { calmo: 0.9, normal: 1, ligeiro: 1.12 }

export function isSpokenLine({ parte }: Pick<Line, 'parte'>, voice: VoiceMode): boolean {
  return voice === 'junto' || (voice === 'puxa' && parte !== 'responde')
}
