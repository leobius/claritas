import { useEffect, useRef, type FormEvent } from 'react'
import { useCloud } from '../../cloud/client'
import { LIMITS, type Comment } from '../../cloud/contract'
import { canComment, cleanDraft, roomLeft, withReadyComment } from '../../wall/draft'
import { wallStore } from '../../wall/store'
import { READY_ANSWERS, READY_COMMENTS } from '../../wall/texts'
import { ConfirmEmailNote } from './ConfirmEmailNote'
import { useDraft } from './useDraft'

interface Props {
  readonly pedido: string
  readonly isMine: boolean
  readonly isNameless: boolean
  readonly focusCount: number
  readonly onSent: (comment: Comment) => void
}

export function CommentForm({ pedido, isMine, isNameless, focusCount, onSent }: Props) {
  const { wall, session } = useCloud()
  const { draft: { texto, isSending, failure }, write, send } = useDraft(pedido)
  const answered = useRef(0)
  const field = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const isWished = wallStore.read().toComment === pedido
    if (focusCount === answered.current && !isWished) return
    answered.current = focusCount
    if (isWished) wallStore.wishToComment(null)
    field.current?.focus({ preventScroll: true })
    field.current?.scrollIntoView({ block: 'center' })
  }, [focusCount, pedido])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!canComment(texto)) return field.current?.focus()
    const comment = await send('comentar', () => wall.comment(pedido, cleanDraft(texto)))
    if (comment) onSent(comment)
  }
  if (!session.isEmailConfirmed) return <ConfirmEmailNote />
  return (
    <form className="wall-comment-form" onSubmit={(event) => void submit(event)}>
      <h3>{isMine ? 'Responda a quem rezou' : 'Deixe uma palavra de apoio'}</h3>
      <div className="wall-ready" role="group" aria-label="Frases prontas">
        {(isMine ? READY_ANSWERS : READY_COMMENTS).map((ready) => (
          <button key={ready} type="button" className="filter-chip" aria-disabled={isSending} onClick={() => write({ texto: withReadyComment(texto, ready).slice(0, LIMITS.comentario.max) })}>
            {ready}
          </button>
        ))}
      </div>
      <label className="wall-field">
        <span>Ou escreva do seu jeito</span>
        <textarea ref={field} rows={2} value={texto} readOnly={isSending} maxLength={LIMITS.comentario.max} aria-describedby="comentario-dica" onChange={(event) => write({ texto: event.target.value })} />
      </label>
      <p id="comentario-dica" className="wall-hint">
        {isMine && isNameless ? 'O seu nome não aparece: o comentário sai como "Quem pediu".' : 'O seu nome aparece no comentário.'} <span aria-live="polite">{roomLeft(texto, LIMITS.comentario.max)}</span>
      </p>
      <p className="wall-failure" role="alert">{failure}</p>
      <button type="submit" className="button primary big" aria-disabled={isSending}>
        {isSending ? 'Enviando' : 'Enviar'}
      </button>
    </form>
  )
}
