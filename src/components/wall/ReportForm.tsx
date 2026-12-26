import { useState, type FormEvent } from 'react'
import { useCloud } from '../../cloud/client'
import { LIMITS, type ReportReason, type ReportTarget } from '../../cloud/contract'
import { cleanDraft } from '../../wall/draft'
import { failureText } from '../../wall/failures'
import { REASONS } from '../../wall/texts'
import { HelpButtons } from '../help/HelpButtons'

interface Props {
  readonly alvo: ReportTarget
  readonly id: string
  readonly onSent: () => void
}

export function ReportForm({ alvo, id, onSent }: Props) {
  const { wall } = useCloud()
  const [reason, setReason] = useState<ReportReason | null>(null)
  const [detail, setDetail] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [failure, setFailure] = useState('')
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!reason) return setFailure('Escolha um motivo.')
    setIsSending(true)
    setFailure('')
    try {
      const motivo = cleanDraft(detail)
      await wall.report({ alvo, id, razao: reason, ...(motivo && { motivo }) })
      onSent()
    } catch (error) {
      setFailure(failureText(error, 'denunciar'))
      setIsSending(false)
    }
  }
  return (
    <form className="wall-report" onSubmit={(event) => void submit(event)}>
      <fieldset>
        <legend>O que aconteceu?</legend>
        {REASONS.map((item) => (
          <label key={item.id} className="wall-reason">
            <input type="radio" name="razao" checked={reason === item.id} onChange={() => setReason(item.id)} />
            {item.rotulo}
          </label>
        ))}
      </fieldset>
      {reason === 'outro' && (
        <label className="name-field">
          <span>Conte em poucas palavras</span>
          <textarea rows={2} value={detail} maxLength={LIMITS.motivo.max} onChange={(event) => setDetail(event.target.value)} />
        </label>
      )}
      {reason === 'perigo' && (
        <div className="wall-danger">
          <p>Se o perigo é agora, ligue antes de denunciar.</p>
          <HelpButtons ids={['samu', 'cvv', 'disque-100']} />
        </div>
      )}
      <p className="wall-failure" role="alert">{failure}</p>
      <div className="wall-sheet-foot">
        <button type="submit" className="button primary big wide" disabled={isSending}>
          {isSending ? 'Enviando' : 'Denunciar'}
        </button>
      </div>
    </form>
  )
}
