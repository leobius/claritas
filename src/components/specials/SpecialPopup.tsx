import { useEffect, useRef } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import type { CurrentNotice } from '../../specials'
import type { Special } from '../../specials/types'

interface Props {
  readonly special: Special
  readonly current: CurrentNotice
  readonly onOpen: () => void
  readonly onClose: () => void
}

export function SpecialPopup({ special, current, onOpen, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const { notice, chamada } = current
  useBackHandler(true, onClose)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="special-popup"
      aria-labelledby="special-popup-title"
      aria-describedby="special-popup-text"
      onCancel={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="special-popup-card">
        <div className="special-popup-art">
          <img src={special.arte.arquivo} alt={special.arte.titulo} style={{ objectPosition: special.arte.posicao }} />
          <span className="special-sparks" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((spark) => (
              <i key={spark} />
            ))}
          </span>
        </div>
        <div className="special-popup-body">
          <p className="special-pill">{chamada}</p>
          <h2 id="special-popup-title">{notice.titulo}</h2>
          <p id="special-popup-text">{notice.texto}</p>
          <button type="button" className="button primary wide" autoFocus onClick={onOpen}>
            {notice.botao}
          </button>
          <button type="button" className="button secondary wide" onClick={onClose}>
            Agora não
          </button>
        </div>
      </div>
    </dialog>
  )
}
