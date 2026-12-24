import { useEffect, useState } from 'react'
import { useAmbienceApi } from '../../ambience/context'
import { nextSound, SOUND_LABEL, type Sound } from '../../ambience/sound'
import { Icon, type IconName } from './Icon'

const NOTE_MS = 2200

const ICONS: Readonly<Record<Sound, IconName>> = { mudo: 'mudo', velas: 'oracoes', canto: 'audio' }

export function SoundButton() {
  const { sound, next } = useAmbienceApi()
  const [note, setNote] = useState('')

  useEffect(() => {
    if (note === '') return
    const timer = window.setTimeout(() => setNote(''), NOTE_MS)
    return () => window.clearTimeout(timer)
  }, [note])

  const change = () => {
    next()
    setNote(SOUND_LABEL[nextSound(sound)])
  }
  return (
    <span className="sound-control">
      <button type="button" className="glass-button sound-button" aria-label={`Som: ${SOUND_LABEL[sound]}`} onClick={change}>
        <Icon name={ICONS[sound]} />
      </button>
      <span className="sound-note" role="status">
        {note}
      </span>
    </span>
  )
}
