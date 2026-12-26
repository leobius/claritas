import { useCallback, useEffect } from 'react'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import type { Comment, Intention, Profile } from '../../cloud/contract'
import { withCommentCount, withoutAuthor } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { SUSPENDED } from '../../wall/texts'
import { askedWhen, commenterOf } from '../../wall/words'
import { CommentForm } from './CommentForm'
import { TargetMenu } from './TargetMenu'
import { useRemote } from './useRemote'

function useComments(owner: string, pedido: string) {
  const { wall } = useCloud()
  const load = useCallback(() => wall.comments(pedido), [wall, pedido])
  const remote = useRemote(load)
  const total = remote.value?.length
  useEffect(() => {
    if (total !== undefined) wallStore.change(owner, (current) => withCommentCount(current, pedido, total))
  }, [owner, pedido, total])
  return remote
}

interface RowProps {
  readonly comment: Comment
  readonly me: Profile
  readonly onGone: (authorId?: string) => void
}

function CommentRow({ comment, me, onGone }: RowProps) {
  const { id, texto, autor, criadoEm, meu } = comment
  const { todayKey } = useApp()
  return (
    <li className="wall-comment">
      <div className="wall-who">
        <strong tabIndex={-1}>{commenterOf(comment)}</strong>
        <time dateTime={criadoEm}>{askedWhen(criadoEm, todayKey)}</time>
        <TargetMenu target={{ alvo: 'comentario', id, isMine: meu, autor }} canModerate={me.modera} onGone={onGone} />
      </div>
      <p>{texto}</p>
    </li>
  )
}

interface Props {
  readonly intention: Intention
  readonly me: Profile
  readonly focusCount: number
}

export function Comments({ intention, me, focusCount }: Props) {
  const { value: comments, failure, update, reload } = useComments(me.id, intention.id)
  const leave = (gone: Comment, authorId?: string) => {
    update((items) => items.filter((item) => item.id !== gone.id && (!authorId || item.autor?.id !== authorId)))
    if (authorId) wallStore.change(me.id, (current) => withoutAuthor(current, authorId))
  }
  return (
    <section className="wall-comments" aria-labelledby="comentarios">
      <h2 id="comentarios" tabIndex={-1}>Comentários</h2>
      {failure && (
        <div className="wall-retry">
          <p className="wall-hint">{failure}</p>
          <button type="button" className="button secondary small" onClick={reload}>
            Tentar de novo
          </button>
        </div>
      )}
      {comments?.length === 0 && <p className="wall-hint">Ninguém comentou ainda.</p>}
      <ol className="wall-comment-list" aria-busy={!comments && !failure}>
        {comments?.map((comment) => (
          <CommentRow key={comment.id} comment={comment} me={me} onGone={(authorId) => leave(comment, authorId)} />
        ))}
      </ol>
      {me.suspenso ? <p className="wall-hint">{SUSPENDED}</p> : <CommentForm pedido={intention.id} isMine={intention.minha} isNameless={intention.autor === null} focusCount={focusCount} onSent={(comment) => (comments ? update((items) => [...items, comment]) : reload())} />}
    </section>
  )
}
