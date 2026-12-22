import { useEffect, useRef } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import type { ArtImage } from '../../content/images'
import { Icon } from '../ui/Icon'

interface Props {
  readonly art: ArtImage
  readonly open: boolean
  readonly onClose: () => void
}

export function PaintingViewer({ art, open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useBackHandler(open, onClose)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="painting-viewer" aria-label={`Pintura: ${art.titulo}`} onClose={onClose} onClick={onClose}>
      <figure>
        <img src={art.arquivo} alt={art.titulo} />
        <figcaption>
          <strong>{art.titulo}</strong>
          <span>
            {art.autor}, {art.data}
          </span>
        </figcaption>
      </figure>
      <button type="button" className="glass-button" aria-label="Fechar a pintura" onClick={onClose}>
        <Icon name="fechar" />
      </button>
    </dialog>
  )
}
