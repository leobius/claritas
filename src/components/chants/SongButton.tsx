import { useChantPlayer } from '../../chants/context'
import type { Chant } from '../../chants/types'
import { Icon } from '../ui/Icon'

export function SongButton({ song, label = `Tocar ${song.titulo}` }: { readonly song: Chant; readonly label?: string }) {
  const { current, playing, failed, play, toggle } = useChantPlayer()
  const isCurrent = current?.slug === song.slug
  const isPlaying = isCurrent && playing
  return (
    <div className="song-control">
      <button type="button" className="button secondary small" aria-label={isPlaying ? `Pausar ${song.titulo}` : label} onClick={() => (isCurrent && !failed ? toggle() : play(song))}>
        <Icon name={isPlaying ? 'pausa' : 'tocar'} />
        {isPlaying ? 'Pausar' : label}
      </button>
      {isCurrent && failed && <small role="alert">Não foi possível tocar esta música.</small>}
    </div>
  )
}
