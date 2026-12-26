import { useApp } from '../../app/context'
import type { Intention, Profile } from '../../cloud/contract'
import { addIntention } from '../../storage/intentions'
import { withoutAuthor, withoutIntention } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { askedWhen, authorOf, commentsLabel, countsFor, endsWhen, hasOthersPraying } from '../../wall/words'
import { Icon } from '../ui/Icon'
import { Reactions } from './Reactions'
import { TargetMenu, type MenuAction } from './TargetMenu'

interface Props {
  readonly intention: Intention
  readonly me: Profile
  readonly onComment: () => void
  readonly onOpen?: () => void
  readonly onGone?: () => void
}

function useKeepPraying({ autor, minha }: Intention): readonly MenuAction[] {
  const { people, updatePeople } = useApp()
  if (!autor || minha) return []
  const keep = () => {
    if (!people.some(({ nome }) => nome === autor.nome)) updatePeople((items) => addIntention(items, { nome: autor.nome, tipo: 'querida' }))
    wallStore.tell(`${autor.nome} está em "Rezar por alguém", só neste aparelho.`)
  }
  return [{ icon: 'oracoes', label: 'Lembrar em "Rezar por alguém"', onChoose: keep }]
}

function Mine({ intention }: { readonly intention: Intention }) {
  const { todayKey } = useApp()
  const counts = countsFor(intention)
  return (
    <p className="wall-mine">
      {counts && <strong>{counts}</strong>}
      <span>{endsWhen(intention, todayKey)}</span>
    </p>
  )
}

export function IntentionCard({ intention, me, onComment, onOpen, onGone }: Props) {
  const { todayKey } = useApp()
  const { id, texto, autor, criadaEm, minha, comentarios } = intention
  const keepPraying = useKeepPraying(intention)
  const leave = (authorId?: string) => {
    wallStore.change(me.id, (wall) => (authorId ? withoutAuthor(wall, authorId) : withoutIntention(wall, id)))
    onGone?.()
  }
  return (
    <article className="wall-intention" aria-labelledby={`pedido-${id}`}>
      <header className="wall-who">
        <h2 id={`pedido-${id}`} tabIndex={-1}>{authorOf(intention)}</h2>
        <time dateTime={criadaEm}>{askedWhen(criadaEm, todayKey)}</time>
      </header>
      <p className="wall-text">{texto}</p>
      {!minha && hasOthersPraying(intention) && <p className="wall-others">Já estão rezando por isto</p>}
      <div className="wall-actions">
        {minha ? <Mine intention={intention} /> : <Reactions intention={intention} owner={me.id} />}
        <TargetMenu
          target={{ alvo: 'intencao', id, isMine: minha, autor }}
          canModerate={me.modera}
          extra={[{ icon: 'balao', label: 'Adicionar um comentário', onChoose: onComment }, ...keepPraying]}
          onGone={leave}
        />
      </div>
      {onOpen && comentarios > 0 && (
        <button type="button" className="wall-open" onClick={onOpen}>
          {commentsLabel(intention)}
          <Icon name="avancar" />
        </button>
      )}
    </article>
  )
}
