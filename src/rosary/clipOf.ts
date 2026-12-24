import type { VoiceClip } from './voice'
import { VOICE_CLIPS } from './voiceClips'

const MEDITATION = '-meditacao'
const TITLE_LINES = 2

export const meditationClip = (mystery: string): string => `${mystery}${MEDITATION}`

export const isPartOfClip = (clipe: string | undefined): boolean => clipe?.endsWith(MEDITATION) ?? false

export function clipOf(clipe: string): VoiceClip | undefined {
  if (!isPartOfClip(clipe)) return VOICE_CLIPS[clipe]
  const whole = VOICE_CLIPS[clipe.slice(0, -MEDITATION.length)]
  return whole && { ...whole, marcas: whole.marcas.slice(TITLE_LINES) }
}
