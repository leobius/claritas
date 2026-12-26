import { useApp } from '../../app/context'
import type { RosaryStep } from '../../content/learn/rosaryWalk'
import type { RosaryMysterySet } from '../../prayers/types'
import { clipOf } from '../../rosary/clipOf'
import { WORDINGS } from '../../rosary/latin'
import { rosaryScript } from '../../rosary/script'
import { voicedMinutes } from '../../rosary/voiceMinutes'

export function useRosaryMinutes() {
  const { prefs } = useApp()
  return (set: RosaryMysterySet, walk: readonly RosaryStep[]) =>
    voicedMinutes(rosaryScript(walk, set, undefined, WORDINGS[prefs.rosaryLanguage]), prefs.rosaryPace, prefs.rosaryVoice, clipOf)
}
