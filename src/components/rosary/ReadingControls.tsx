import { PACES, type Pace } from '../../rosary/script'
import { VOICES, type VoiceMode } from '../../rosary/reader'
import { Icon } from '../ui/Icon'

const PACE_LABEL: Readonly<Record<Pace, string>> = { calmo: 'Calmo', normal: 'Normal', ligeiro: 'Ligeiro' }
const VOICE_LABEL: Readonly<Record<VoiceMode, string>> = { sem: 'Sem voz', junto: 'Voz junto', puxa: 'Voz puxa' }

function after<T>(options: readonly T[], value: T): T {
  return options[(options.indexOf(value) + 1) % options.length]
}

interface Props {
  readonly playing: boolean
  readonly resting: boolean
  readonly pace: Pace
  readonly voice: VoiceMode
  readonly hasVoice: boolean
  readonly onToggle: () => void
  readonly onBack?: () => void
  readonly onNext: () => void
  readonly onPace: (pace: Pace) => void
  readonly onVoice: (voice: VoiceMode) => void
}

export function ReadingControls({ playing, resting, pace, voice, hasVoice, onToggle, onBack, onNext, onPace, onVoice }: Props) {
  return (
    <div className={resting ? 'rosary-controls is-resting' : 'rosary-controls'}>
      <button type="button" className="rosary-choice" aria-label={`Ritmo: ${PACE_LABEL[pace]}`} onClick={() => onPace(after(PACES, pace))}>
        {PACE_LABEL[pace]}
      </button>
      <div className="rosary-moves">
        <button type="button" className="icon-button" aria-label="Oração anterior" onClick={onBack} disabled={!onBack}>
          <Icon name="voltar" />
        </button>
        <button type="button" className="rosary-play" aria-label={playing ? 'Pausar' : 'Continuar'} onClick={onToggle}>
          <Icon name={playing ? 'pausa' : 'tocar'} />
        </button>
        <button type="button" className="icon-button" aria-label="Próxima oração" onClick={onNext}>
          <Icon name="avancar" />
        </button>
      </div>
      {hasVoice ? (
        <button type="button" className="rosary-choice" aria-label={`Voz: ${VOICE_LABEL[voice]}`} onClick={() => onVoice(after(VOICES, voice))}>
          {VOICE_LABEL[voice]}
        </button>
      ) : (
        <span className="rosary-choice" />
      )}
    </div>
  )
}
