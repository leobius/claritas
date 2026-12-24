import type { AmbiencePlan } from './plans'

export const VOLUME = 0.4
export const UNDER_VOICE = 0.16
export const FADE_S = 2

export interface Loop {
  readonly fadeTo: (volume: number, seconds: number) => void
  readonly close: () => void
}

export interface AmbienceEngine {
  readonly setPlan: (plan: AmbiencePlan | null) => void
  readonly setEnabled: (isEnabled: boolean) => void
  readonly setHidden: (isHidden: boolean) => void
  readonly setUnderVoice: (isUnder: boolean) => void
}

interface Scene {
  readonly plan: AmbiencePlan | null
  readonly isEnabled: boolean
  readonly isHidden: boolean
  readonly isUnderVoice: boolean
}

function volumeIn({ plan, isEnabled, isHidden, isUnderVoice }: Scene): number {
  if (!isEnabled || isHidden || !plan || plan.silencio) return 0
  return isUnderVoice ? UNDER_VOICE : VOLUME
}

export function createAmbience(openLoop: () => Loop): AmbienceEngine {
  let scene: Scene = { plan: null, isEnabled: false, isHidden: false, isUnderVoice: false }
  let loop: Loop | null = null
  let volume = 0

  const change = (part: Partial<Scene>) => {
    scene = { ...scene, ...part }
    if (!scene.isEnabled) {
      loop?.close()
      loop = null
      volume = 0
      return
    }
    const next = volumeIn(scene)
    const isLeaving = part.isHidden === true && loop !== null
    if (next === volume && !isLeaving) return
    volume = next
    loop ??= openLoop()
    loop.fadeTo(volume, scene.isHidden ? 0 : FADE_S)
  }

  return {
    setPlan: (plan) => change({ plan }),
    setEnabled: (isEnabled) => change({ isEnabled }),
    setHidden: (isHidden) => change({ isHidden }),
    setUnderVoice: (isUnderVoice) => change({ isUnderVoice }),
  }
}
