import { useChantPlayer } from '../../chants/context'

export function MiniPlayer() {
  const { current, playing, failed, toggle, stop } = useChantPlayer()
  if (!current) return null
  return (
    <aside className="mini-player" aria-label="Canto gregoriano tocando">
      <button type="button" className="mini-player-toggle" onClick={toggle} aria-label={playing ? 'Pausar o canto' : 'Tocar o canto'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
        </svg>
      </button>
      <div className="mini-player-text">
        <strong>{current.titulo}</strong>
        <small>{failed ? 'Não foi possível tocar este canto.' : `Canto gregoriano · ${current.tema}`}</small>
      </div>
      <button type="button" className="mini-player-close" onClick={stop} aria-label="Fechar o player">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </aside>
  )
}
