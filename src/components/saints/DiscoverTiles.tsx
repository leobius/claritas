import { useApp } from '../../app/context'
import { faceOf } from '../../content/artLight'
import { paintingByName } from '../../content/paintingByName'
import { GOSPEL_ENCOUNTERS } from '../../gospel'
import { SACRED_IMAGES } from '../../iconography'
import { IMAGES } from '../../content/images'
import type { Page } from '../../navigation/routes'

const STATUE_EXAMPLE = 'santo-antonio'

interface TileProps {
  readonly title: string
  readonly image?: string
  readonly page: Page
}

function DiscoverTile({ title, image, page }: TileProps) {
  const { open } = useApp()
  return (
    <button type="button" className="discover-tile" onClick={() => open(page)}>
      {image && <img src={image} alt="" loading="lazy" />}
      <strong>{title}</strong>
    </button>
  )
}

export function DiscoverTiles() {
  const [first] = GOSPEL_ENCOUNTERS
  const gospelArt = first && paintingByName(first.imagem)
  const statue = IMAGES[STATUE_EXAMPLE]
  if (GOSPEL_ENCOUNTERS.length === 0 && SACRED_IMAGES.length === 0) return null
  return (
    <div className="discover-tiles">
      {first && <DiscoverTile title="Jesus olhou para eles" image={gospelArt && faceOf(gospelArt)} page={{ kind: 'evangelhos' }} />}
      {SACRED_IMAGES.length > 0 && <DiscoverTile title="Que imagem é esta?" image={statue && faceOf(statue)} page={{ kind: 'imagens' }} />}
    </div>
  )
}
