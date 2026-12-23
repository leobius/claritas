import { useEffect, useRef, useState } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate } from '../../liturgy/labels'
import { Icon } from '../ui/Icon'
import type { Photo } from './usePhotos'

interface Props {
  readonly photo: Photo
  readonly isCover: boolean
  readonly onCover: () => void
  readonly onRemove: () => void
  readonly onClose: () => void
}

export function PhotoViewer({ photo, isCover, onCover, onRemove, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [asking, setAsking] = useState(false)
  useBackHandler(true, onClose)
  useEffect(() => ref.current?.showModal(), [])
  const day = longDate(fromIsoKey(photo.em.slice(0, 10)))
  return (
    <dialog ref={ref} className="painting-viewer photo-viewer" aria-label={`Foto de ${day}`} onClose={onClose}>
      <figure>
        <img src={photo.url} alt={`Foto da sua paróquia, ${day}`} />
        <figcaption>
          <span>{asking ? 'Apagar esta foto? Não dá para desfazer.' : day}</span>
        </figcaption>
        {asking ? (
          <div className="button-row">
            <button type="button" className="button secondary" onClick={() => setAsking(false)}>
              Cancelar
            </button>
            <button type="button" className="button secondary danger" onClick={onRemove}>
              Apagar
            </button>
          </div>
        ) : (
          <div className="button-row">
            {!isCover && (
              <button type="button" className="button secondary" onClick={onCover}>
                Usar como capa
              </button>
            )}
            <button type="button" className="button secondary danger" onClick={() => setAsking(true)}>
              Apagar foto
            </button>
          </div>
        )}
      </figure>
      <button type="button" className="glass-button" aria-label="Fechar a foto" onClick={onClose}>
        <Icon name="fechar" />
      </button>
    </dialog>
  )
}
