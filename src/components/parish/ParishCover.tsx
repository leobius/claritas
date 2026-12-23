import { useApp } from '../../app/context'
import { mapLink, phoneLabel, placeLabel } from '../../parish/directory'
import { Icon } from '../ui/Icon'
import { PhotoButtons } from './PhotoButtons'
import type { Photos } from './usePhotos'

export function ParishCover({ photos }: { readonly photos: Photos }) {
  const { parish } = useApp()
  const cover = photos.items.find(({ id }) => id === parish.capa) ?? photos.items.at(-1)
  const { lugar } = parish
  return (
    <section className="panel parish-cover">
      {cover ? (
        <img className="parish-photo" src={cover.url} alt={`Foto de ${parish.nome}`} />
      ) : (
        <div className="parish-photo is-empty">
          <Icon name="igreja" />
          <p>Coloque aqui a foto da sua Igreja</p>
          <PhotoButtons onPick={(files) => void photos.add(files)} />
        </div>
      )}
      {lugar && (
        <div className="parish-address">
          <p>{placeLabel(lugar)}</p>
          <div className="button-row">
            <a className="button secondary" href={mapLink(lugar)} target="_blank" rel="noopener noreferrer">
              Como chegar
            </a>
            {lugar.telefone && (
              <a className="button secondary" href={`tel:+55${lugar.telefone}`} aria-label={`Ligar para ${phoneLabel(lugar.telefone)}`}>
                Ligar
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
