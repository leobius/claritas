import { useAmbienceApi } from '../../ambience/context'
import { Icon } from './Icon'

export function SoundButton() {
  const { enabled, toggle } = useAmbienceApi()
  return (
    <button type="button" className="glass-button sound-button" aria-pressed={enabled} aria-label="Canto ao fundo" onClick={toggle}>
      <Icon name={enabled ? 'audio' : 'mudo'} />
    </button>
  )
}
