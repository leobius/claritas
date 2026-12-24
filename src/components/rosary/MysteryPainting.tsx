import type { CSSProperties } from 'react'
import { artLight, focusOf } from '../../content/artLight'
import type { ArtImage } from '../../content/images'

interface Props {
  readonly art: ArtImage | undefined
  readonly playing: boolean
  readonly glory: boolean
}

export function MysteryPainting({ art, playing, glory }: Props) {
  if (!art) return <div className="mystery-painting" />
  const [x, y] = artLight(art).foco
  return (
    <div className="mystery-painting" aria-hidden="true">
      <img
        key={art.arquivo}
        className={playing ? 'is-moving' : undefined}
        src={art.arquivo}
        alt=""
        style={{ objectPosition: focusOf(art), '--foco': `${x}% ${y}%` } as CSSProperties}
      />
      <span className={glory ? 'painting-glory is-lit' : 'painting-glory'} style={{ '--foco': `${x}% ${y}%` } as CSSProperties} />
    </div>
  )
}
