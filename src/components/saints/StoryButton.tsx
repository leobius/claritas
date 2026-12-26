import { useChantPlayer } from '../../chants/context'
import type { Track } from '../../chants/types'
import { minutesOf } from '../../saints/storyAudio'
import { SYNTHETIC_NOTE } from '../../voice/note'
import { SongButton } from '../chants/SongButton'

export function StoryButton({ track }: { readonly track: Track }) {
  const { current, failed } = useChantPlayer()
  return (
    <div className="story-voice">
      <SongButton song={track} label={`Ouvir a história · ${minutesOf(track)}`} />
      {current?.slug === track.slug && !failed && <small>{SYNTHETIC_NOTE} Pode bloquear a tela: a história continua.</small>}
    </div>
  )
}
