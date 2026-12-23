import { useState } from 'react'
import { useApp } from '../../app/context'
import { setCover } from '../../storage/parish'
import { PhotoButtons } from './PhotoButtons'
import { PhotoViewer } from './PhotoViewer'
import type { Photos } from './usePhotos'

export function PhotoGallery({ photos }: { readonly photos: Photos }) {
  const { parish, updateParish } = useApp()
  const [openId, setOpenId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const open = photos.items.find(({ id }) => id === openId)
  const add = async (files: readonly File[]) => {
    setSaving(true)
    await photos.add(files)
    setSaving(false)
  }
  const remove = async (id: number) => {
    setOpenId(null)
    if (parish.capa === id) updateParish((current) => setCover(current, undefined))
    await photos.remove(id)
  }
  return (
    <section className="panel parish-block">
      <h2 className="panel-title">As suas fotos</h2>
      {photos.items.length === 0 && <p className="reading">Guarde aqui o altar, a festa da padroeira, os amigos depois da Missa.</p>}
      {photos.items.length > 0 && (
        <ul className="photo-grid">
          {photos.items.map((photo, index) => (
            <li key={photo.id}>
              <button type="button" aria-label={`Abrir a foto ${index + 1}`} onClick={() => setOpenId(photo.id)}>
                <img src={photo.url} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <PhotoButtons onPick={(files) => void add(files)} />
      <p className="path-note" role="status">
        {saving && 'Guardando…'}
        {!saving && photos.failed && 'Não foi possível guardar uma das fotos. Veja se há espaço no aparelho.'}
        {!saving && !photos.failed && 'As fotos ficam só neste aparelho e não entram na cópia. Durante a Missa, deixe o celular guardado.'}
      </p>
      {open && (
        <PhotoViewer
          photo={open}
          isCover={open.id === parish.capa}
          onCover={() => {
            updateParish((current) => setCover(current, open.id))
            setOpenId(null)
          }}
          onRemove={() => void remove(open.id)}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  )
}
