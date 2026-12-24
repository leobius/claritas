import { useEffect, useState } from 'react'
import { GREGORIAN } from '../../chants/carols'
import { useChantPlayer } from '../../chants/context'
import type { Chant } from '../../chants/types'
import { Icon } from '../ui/Icon'

function Bubble({ chant, playing, onOpen }: { readonly chant: Chant; readonly playing: boolean; readonly onOpen: () => void }) {
  return (
    <button type="button" className={playing ? 'player-bubble is-playing' : 'player-bubble'} onClick={onOpen} aria-label={`Mostrar o player: ${chant.titulo}`}>
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>
  )
}

export function MiniPlayer() {
  const { current, playing, failed, toggle, stop } = useChantPlayer()
  const [collapsed, setCollapsed] = useState(false)
  const takesSpace = current !== null && !collapsed

  useEffect(() => {
    document.documentElement.classList.toggle('has-player', takesSpace)
  }, [takesSpace])

  if (!current) return null
  if (collapsed) return <Bubble chant={current} playing={playing} onOpen={() => setCollapsed(false)} />
  return (
    <aside className="mini-player" aria-label="Música tocando">
      <button type="button" className="mini-player-toggle" onClick={toggle} aria-label={playing ? 'Pausar a música' : 'Tocar a música'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
        </svg>
      </button>
      <div className="mini-player-text">
        <strong>{current.titulo}</strong>
        <small>{failed ? 'Não foi possível tocar esta música.' : `${current.genero ?? GREGORIAN} · ${current.tema}`}</small>
      </div>
      <button type="button" className="mini-player-close" onClick={() => setCollapsed(true)} aria-label="Recolher o player">
        <Icon name="baixo" />
      </button>
      <button type="button" className="mini-player-close" onClick={stop} aria-label="Parar e fechar o player">
        <Icon name="fechar" />
      </button>
    </aside>
  )
}
