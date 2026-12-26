import { useEffect, useState } from 'react'
import { useChantPlayer } from '../../chants/context'
import { FAILURE_TEXT } from '../../chants/failure'
import type { Track } from '../../chants/types'
import { Icon } from '../ui/Icon'
import { PlayerLine, PlayerTime } from './PlayerClock'

const BACK_S = 10

function Bubble({ track, playing, onOpen }: { readonly track: Track; readonly playing: boolean; readonly onOpen: () => void }) {
  return (
    <button type="button" autoFocus className={playing ? 'player-bubble is-playing' : 'player-bubble'} onClick={onOpen} aria-label={`Mostrar o player: ${track.titulo}`}>
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>
  )
}

function ToggleButton() {
  const { playing, failed, toggle } = useChantPlayer()
  const action = failed ? 'Tentar de novo' : 'Tocar'
  return (
    <button type="button" className="mini-player-toggle" onClick={toggle} aria-label={playing ? 'Pausar' : action}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {playing ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
      </svg>
    </button>
  )
}

function BackButton() {
  const { skip } = useChantPlayer()
  return (
    <button type="button" className="mini-player-button mini-player-back" onClick={() => skip(-BACK_S)} aria-label={`Voltar ${BACK_S} segundos`}>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 12a8.5 8.5 0 1 0 2.7-6.2M6 2v4h4" fill="none" />
        <text x="12" y="15">
          {BACK_S}
        </text>
      </svg>
    </button>
  )
}

function Caption({ track }: { readonly track: Track }) {
  const { loading, failure } = useChantPlayer()
  const notice = failure ? FAILURE_TEXT[failure] : loading && 'Carregando'
  return (
    <div className={failure ? 'mini-player-text has-failed' : 'mini-player-text'}>
      <strong>{track.titulo}</strong>
      {!notice && <PlayerTime />}
      <small role="status">{notice}</small>
    </div>
  )
}

function FullPlayer({ track, wasCollapsed, onCollapse }: { readonly track: Track; readonly wasCollapsed: boolean; readonly onCollapse: () => void }) {
  const { failed, stop } = useChantPlayer()
  return (
    <aside className="mini-player" aria-label="Tocando agora">
      <ToggleButton />
      {track.falada && !failed && <BackButton />}
      <Caption track={track} />
      {!failed && (
        <button type="button" autoFocus={wasCollapsed} className="mini-player-button" onClick={onCollapse} aria-label="Recolher o player">
          <Icon name="baixo" />
        </button>
      )}
      <button type="button" className="mini-player-button" onClick={stop} aria-label="Parar e fechar o player">
        <Icon name="fechar" />
      </button>
      {!failed && <PlayerLine />}
    </aside>
  )
}

function OpenPlayer({ track }: { readonly track: Track }) {
  const { playing, failed } = useChantPlayer()
  const [collapsed, setCollapsed] = useState<boolean | null>(null)
  const isBubble = collapsed === true && !failed

  useEffect(() => {
    document.documentElement.classList.toggle('has-player', !isBubble)
    return () => document.documentElement.classList.remove('has-player')
  }, [isBubble])

  if (isBubble) return <Bubble track={track} playing={playing} onOpen={() => setCollapsed(false)} />
  return <FullPlayer track={track} wasCollapsed={collapsed === false} onCollapse={() => setCollapsed(true)} />
}

export function MiniPlayer() {
  const { current } = useChantPlayer()
  return current && <OpenPlayer track={current} />
}
