import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { stableShuffle } from '../../design/random'
import { paintingOf } from '../../content/artLight'
import { SAINTS } from '../../saints'
import { featuredCover } from '../../saints/featured'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { DiscoverTiles } from './DiscoverTiles'
import { DoorsBlock } from './DoorsBlock'
import { FeaturedSaint } from './FeaturedSaint'
import { SaintFace } from './SaintFace'

const CLOUD_SIZE = 14
const WITH_PAINTING = SAINTS.filter(paintingOf)

function CloudOfWitnesses() {
  const { open, todayKey } = useApp()
  const saints = useMemo(() => stableShuffle(WITH_PAINTING, (saint) => `${todayKey}${saint.id}`).slice(0, CLOUD_SIZE), [todayKey])
  return (
    <button type="button" className="cloud" onClick={() => open({ kind: 'santos' })}>
      <span className="cloud-faces" aria-hidden="true">
        {saints.map((saint) => (
          <SaintFace key={saint.id} saint={saint} className="cloud-face" />
        ))}
      </span>
      <span className="cloud-text">
        <strong>Todos os santos</strong>
        <small>Pelo nome, pelo dia ou por uma palavra</small>
      </span>
    </button>
  )
}

export function SaintsScreen() {
  const { open, todayKey } = useApp()
  const cover = useMemo(() => featuredCover(todayKey), [todayKey])
  return (
    <div className="page saints-page">
      <PageHeader
        title="Santos"
        action={
          <button type="button" className="glass-button" aria-label="Buscar um santo" onClick={() => open({ kind: 'santos' })}>
            <Icon name="busca" />
          </button>
        }
      />
      {cover && <FeaturedSaint cover={cover} />}
      <DoorsBlock />
      <DiscoverTiles />
      <CloudOfWitnesses />
    </div>
  )
}
