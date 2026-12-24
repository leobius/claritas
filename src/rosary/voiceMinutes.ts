import { lineTime, type Line, type Pace, type Script } from './script'
import { HALF_BREATH_MS, isSpokenLine, PRAYER_BREATH_MS, VOICE_RATE, type VoiceClip, type VoiceMode } from './voice'

const MINUTE_MS = 60_000

function opensClip(line: Line, before: Line | undefined): boolean {
  return line.clipe !== before?.clipe || line.passo !== before?.passo
}

export function voicedMinutes({ linhas }: Script, pace: Pace, voice: VoiceMode, clips: Readonly<Record<string, VoiceClip>>): number {
  const total = linhas.reduce((sum, line, index) => {
    const clip = isSpokenLine(line, voice) ? clips[line.clipe ?? ''] : undefined
    if (!clip) return sum + lineTime(line, pace)
    if (!opensClip(line, linhas[index - 1])) return sum
    const breath = line.parte === 'puxa' ? HALF_BREATH_MS : PRAYER_BREATH_MS
    return sum + (clip.dura * 1000) / VOICE_RATE[pace] + breath
  }, 0)
  return Math.max(1, Math.round(total / MINUTE_MS))
}
