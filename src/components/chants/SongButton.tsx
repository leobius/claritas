import { useChantPlayer } from '../../chants/context'
import { FAILURE_TEXT } from '../../chants/failure'
import type { Track } from '../../chants/types'
import { Icon } from '../ui/Icon'

export function SongButton({ song, label = `Tocar ${song.titulo}` }: { readonly song: Track; readonly label?: string }) {
  const { current, playing, failure, play, toggle } = useChantPlayer()
  const isCurrent = current?.slug === song.slug
  const isPlaying = isCurrent && playing
  return (
    <div className="song-control">
      <button type="button" className="button secondary small" aria-label={isPlaying ? `Pausar ${song.titulo}` : label} onClick={() => (isCurrent ? toggle() : play(song))}>
        <Icon name={isPlaying ? 'pausa' : 'tocar'} />
        {isPlaying ? 'Pausar' : label}
      </button>
      {isCurrent && failure && <small role="alert">{FAILURE_TEXT[failure]}</small>}
    </div>
  )
}
