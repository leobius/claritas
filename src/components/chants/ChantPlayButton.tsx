import { useChantPlayer } from '../../chants/context'
import type { Track } from '../../chants/types'

export function ChantPlayButton({ chant }: { readonly chant: Track }) {
  const { current, playing, play, toggle } = useChantPlayer()
  const isCurrent = current?.slug === chant.slug
  const isPlaying = isCurrent && playing
  return (
    <button type="button" className="chant-play" onClick={() => (isCurrent ? toggle() : play(chant))} aria-label={`${isPlaying ? 'Pausar' : 'Ouvir'} ${chant.titulo}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {isPlaying ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
      </svg>
    </button>
  )
}
