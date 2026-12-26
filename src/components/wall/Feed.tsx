import { useApp } from '../../app/context'
import type { Profile } from '../../cloud/contract'
import type { FeedId } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { EmptyState } from '../ui/EmptyState'
import { IntentionCard } from './IntentionCard'
import { useFeed } from './useWall'
import { WallWaiting } from './WallWaiting'

export function WallFailure({ text, onRetry }: { readonly text: string; readonly onRetry: () => void }) {
  return (
    <EmptyState
      icon="maos"
      title="O mural não abriu"
      actions={
        <button type="button" className="button secondary" onClick={onRetry}>
          Tentar de novo
        </button>
      }
    >
      {text}
    </EmptyState>
  )
}

function Quiet({ id }: { readonly id: FeedId }) {
  if (id === 'minhas') {
    return (
      <EmptyState icon="maos" title="Nenhum pedido seu agora">
        Quando você pedir oração, o seu pedido aparece aqui por 30 dias.
      </EmptyState>
    )
  }
  return (
    <EmptyState icon="maos" title="O mural está em silêncio">
      Ninguém pediu oração nestes dias. O primeiro pedido pode ser o seu.
    </EmptyState>
  )
}

export function Feed({ id, me }: { readonly id: FeedId; readonly me: Profile }) {
  const { open } = useApp()
  const { items, status, failure, hasMore, isLoadingMore, reload, loadMore } = useFeed(me.id, id)
  if (status === 'abrindo') return <WallWaiting />
  if (status === 'falhou') return <WallFailure text={failure} onRetry={reload} />
  if (items.length === 0 && !hasMore) return <Quiet id={id} />
  const openOne = (pedido: string) => {
    wallStore.tell('')
    open({ kind: 'pedido', id: pedido })
  }
  const comment = (pedido: string) => {
    wallStore.wishToComment(pedido)
    openOne(pedido)
  }
  return (
    <div className="wall-list">
      {failure && <p className="wall-stale">{failure}</p>}
      {items.map((intention) => (
        <IntentionCard key={intention.id} intention={intention} me={me} onOpen={() => openOne(intention.id)} onComment={() => comment(intention.id)} />
      ))}
      {hasMore && (
        <button type="button" className="button secondary wall-more" disabled={isLoadingMore} onClick={loadMore}>
          {isLoadingMore ? 'Buscando' : 'Ver mais pedidos'}
        </button>
      )}
    </div>
  )
}
