import type { CSSProperties } from 'react'
import { focusOf } from '../../content/artLight'
import type { ArtImage } from '../../content/images'
import '../../styles/painted.css'

export interface TileInfo {
  readonly id: string
  readonly art: ArtImage
  readonly cor?: string
  readonly rotulo: string
  readonly titulo: string
  readonly onOpen: () => void
}

export function PaintedTile({ id, art, cor, rotulo, titulo, onOpen }: TileInfo) {
  return (
    <button type="button" className="painted-tile" data-id={id} style={cor ? ({ '--tinta': cor } as CSSProperties) : undefined} onClick={onOpen}>
      <img src={art.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(art) }} />
      <span>
        <small>{rotulo}</small>
        <strong>{titulo}</strong>
      </span>
    </button>
  )
}

export function PaintedTiles({ tiles, name }: { readonly tiles: readonly TileInfo[]; readonly name?: string }) {
  const isOdd = tiles.length % 2 === 1
  return (
    <ul className={name ? `painted-tiles ${name}` : 'painted-tiles'}>
      {tiles.map((tile, index) => (
        <li key={tile.id} className={index === 0 && isOdd ? 'is-large' : undefined}>
          <PaintedTile {...tile} />
        </li>
      ))}
    </ul>
  )
}
