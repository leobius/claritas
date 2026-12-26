import { useState } from 'react'
import { useApp } from '../../app/context'
import type { Profile } from '../../cloud/contract'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { Comments } from './Comments'
import { WallFailure } from './Feed'
import { IntentionCard } from './IntentionCard'
import { useIntention } from './useWall'
import { WallDoor } from './WallDoor'
import { WallNotice } from './WallNotice'
import { WallWaiting } from './WallWaiting'

const TITLE = 'Pedido de oração'

function OneIntention({ id, me }: { readonly id: string; readonly me: Profile }) {
  const { back } = useApp()
  const { intention, status, failure, reload } = useIntention(me.id, id)
  const [focusCount, setFocusCount] = useState(0)
  if (status === 'abrindo') return <WallWaiting />
  if (status === 'falhou') return <WallFailure text={failure} onRetry={reload} />
  if (!intention) {
    return (
      <EmptyState
        icon="maos"
        title="Este pedido já saiu do mural"
        actions={
          <button type="button" className="button secondary" onClick={back}>
            Voltar
          </button>
        }
      >
        Cada pedido fica 30 dias, e quem pediu pode apagar antes. A oração feita não se perde.
      </EmptyState>
    )
  }
  return (
    <>
      <IntentionCard intention={intention} me={me} onComment={() => setFocusCount((count) => count + 1)} onGone={back} />
      <Comments intention={intention} me={me} focusCount={focusCount} />
    </>
  )
}

export function WallIntentionScreen({ id }: { readonly id: string }) {
  return (
    <WallDoor title={TITLE}>
      {(me) => (
        <div className="page wall-page">
          <PageHeader showBack title={TITLE} />
          <OneIntention id={id} me={me} />
          <WallNotice />
        </div>
      )}
    </WallDoor>
  )
}
