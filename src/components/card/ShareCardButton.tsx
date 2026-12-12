import { useState } from 'react'
import type { DayCard } from '../../content/types'
import { shareDayCard, type ShareResult } from '../../share/shareCard'
import { Icon } from '../ui/Icon'

const STATUS: Readonly<Record<ShareResult, string>> = {
  compartilhado: '',
  cancelado: '',
  copiado: 'Texto copiado. Cole na conversa.',
  falhou: 'Não foi possível compartilhar agora.',
}

interface Props {
  readonly card: DayCard
  readonly dateLabel: string
  readonly liturgicalLine: string
}

export function ShareCardButton({ card, dateLabel, liturgicalLine }: Props) {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const share = async () => {
    setBusy(true)
    setStatus('')
    const result = await shareDayCard({ card, dateLabel, liturgicalLine })
    setStatus(STATUS[result])
    setBusy(false)
  }
  return (
    <>
      <button type="button" className="button secondary" onClick={share} disabled={busy}>
        <Icon name="compartilhar" />
        {busy ? 'Preparando a imagem' : 'Compartilhar'}
      </button>
      {status && <p className="share-status" role="status">{status}</p>}
    </>
  )
}
