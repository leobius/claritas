import { useRef, type ChangeEvent } from 'react'

export function PhotoButtons({ onPick }: { readonly onPick: (files: readonly File[]) => void }) {
  const camera = useRef<HTMLInputElement>(null)
  const album = useRef<HTMLInputElement>(null)
  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const files = [...(event.target.files ?? [])]
    event.target.value = ''
    if (files.length > 0) onPick(files)
  }
  return (
    <div className="button-row">
      <button type="button" className="button primary" onClick={() => camera.current?.click()}>
        Tirar foto
      </button>
      <button type="button" className="button secondary" onClick={() => album.current?.click()}>
        Escolher fotos
      </button>
      <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={pick} />
      <input ref={album} type="file" accept="image/*" multiple hidden onChange={pick} />
    </div>
  )
}
