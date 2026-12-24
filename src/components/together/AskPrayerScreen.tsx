import { useRef, useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { useShareText } from '../../share/useShareText'
import { cleanReason, REASON_MAX } from '../../together/link'
import { messageFor } from '../../together/messages'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'

export function AskPrayerScreen() {
  const { prefs, todayKey, open } = useApp()
  const { message, send } = useShareText()
  const [reason, setReason] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const motivo = cleanReason(reason)
    if (motivo === '') return field.current?.focus()
    await send('Pedir oração', messageFor({ tipo: 'pedido', motivo, de: prefs.name }, { todayKey }))
  }
  return (
    <div className="page">
      <PageHeader showBack title="Pedir oração" intro="Uma prova, uma doença em casa, uma decisão. São Paulo também pedia que rezassem por ele (1Ts 5,25)." />
      <form className="panel intention-form" onSubmit={(event) => void submit(event)}>
        <label className="name-field">
          <span>Pelo que você quer que rezem?</span>
          <textarea ref={field} rows={3} value={reason} maxLength={REASON_MAX} onChange={(event) => setReason(event.target.value)} />
        </label>
        <p className="path-note">Escreva só o que você contaria a quem vai receber.</p>
        <button type="submit" className="button primary big">
          <Icon name="compartilhar" />
          Mandar para alguém
        </button>
        <p className="summary-note" role="status">
          {message}
        </p>
      </form>
      <p className="path-note">Se você está em perigo ou pensando em se machucar, não espere: fale com alguém agora.</p>
      <button type="button" className="button secondary" onClick={() => open({ kind: 'ajuda' })}>
        <Icon name="telefone" />
        Preciso de ajuda
      </button>
    </div>
  )
}
