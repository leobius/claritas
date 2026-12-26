import { useState } from 'react'
import { focusOf } from '../../content/artLight'
import type { NovenaImage } from '../../novenas/types'
import { PaintingViewer } from '../home/PaintingViewer'

interface Props {
  readonly image: NovenaImage
}

export function NovenaPicture({ image }: Props) {
  const [isViewing, setViewing] = useState(false)
  return (
    <figure className="painted-picture">
      <button type="button" aria-label={`Ver inteira: ${image.titulo}`} onClick={() => setViewing(true)}>
        <img src={image.arquivo} alt={image.titulo} loading="lazy" decoding="async" style={{ objectPosition: focusOf(image) }} />
      </button>
      <figcaption>{image.legenda}</figcaption>
      <PaintingViewer art={image} open={isViewing} onClose={() => setViewing(false)} />
    </figure>
  )
}
