import { useState } from 'react'
import { useApp } from '../../app/context'
import type { Profile } from '../../cloud/contract'
import type { FeedId } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { WALL_INTRO } from '../../wall/texts'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { BlockedPeople } from './BlockedPeople'
import { Composer } from './Composer'
import { Feed } from './Feed'
import { WallDoor } from './WallDoor'
import { WallNotice } from './WallNotice'

const FEEDS: readonly { readonly id: FeedId; readonly label: string }[] = [
  { id: 'todas', label: 'Todos' },
  { id: 'minhas', label: 'Meus pedidos' },
]

function Wall({ me }: { readonly me: Profile }) {
  const { open } = useApp()
  const [feed, setFeed] = useState<FeedId>('todas')
  const choose = (next: FeedId) => {
    wallStore.tell('')
    setFeed(next)
  }
  const reports = me.modera && (
    <button type="button" className="button secondary small" onClick={() => open({ kind: 'moderacao' })}>
      Denúncias
    </button>
  )
  return (
    <div className="page wall-page">
      <PageHeader showBack title="Mural de orações" intro={WALL_INTRO} action={reports} />
      <Composer me={me} />
      <Segmented label="Quais pedidos" options={FEEDS} value={feed} onChange={choose} />
      <Feed key={feed} id={feed} me={me} />
      {feed === 'minhas' && <BlockedPeople />}
      <WallNotice />
    </div>
  )
}

export function WallScreen() {
  return <WallDoor title="Mural de orações">{(me) => <Wall key={me.id} me={me} />}</WallDoor>
}
