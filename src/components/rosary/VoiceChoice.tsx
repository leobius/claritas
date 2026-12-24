import { useApp } from '../../app/context'
import type { VoiceMode } from '../../rosary/reader'
import { VOICE_CLIPS } from '../../rosary/voiceClips'
import { setRosaryVoice } from '../../storage/preferences'
import { Segmented } from '../ui/Segmented'

const OPTIONS: readonly { readonly id: VoiceMode; readonly label: string }[] = [
  { id: 'sem', label: 'Sem voz' },
  { id: 'junto', label: 'Voz junto' },
  { id: 'puxa', label: 'Voz puxa' },
]

const DETAILS: Readonly<Record<VoiceMode, string>> = {
  sem: 'O texto avança sozinho, no seu ritmo.',
  junto: 'A voz reza tudo com você.',
  puxa: 'A voz começa cada oração e você responde.',
}

const SYNTHETIC_NOTE = 'As vozes são sintéticas, feitas por computador.'

export function VoiceChoice() {
  const { prefs, updatePrefs } = useApp()
  if (Object.keys(VOICE_CLIPS).length === 0) return null
  return (
    <div className="voice-choice">
      <Segmented label="Voz" options={OPTIONS} value={prefs.rosaryVoice} onChange={(voice) => updatePrefs((current) => setRosaryVoice(current, voice))} />
      <p className="path-note">
        {DETAILS[prefs.rosaryVoice]} {prefs.rosaryVoice !== 'sem' && SYNTHETIC_NOTE}
      </p>
    </div>
  )
}
