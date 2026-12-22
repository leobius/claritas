import { useState } from 'react'
import type { ShareResult } from '../../share/shareCard'
import { shareText } from '../../share/shareText'
import type { SpecialBlock } from '../../specials/types'
import { Icon } from '../ui/Icon'

const STATUS: Readonly<Record<ShareResult, string>> = {
  compartilhado: '',
  cancelado: '',
  copiado: 'Texto copiado. Cole na conversa.',
  falhou: 'Não foi possível compartilhar agora.',
}

export function ShareBlock({ block }: { readonly block: Extract<SpecialBlock, { tipo: 'compartilhar' }> }) {
  const [status, setStatus] = useState('')
  const share = async () => setStatus(STATUS[await shareText(block.titulo, block.mensagem)])
  return (
    <section className="panel share-panel">
      <div>
        <h2 className="panel-heading">{block.titulo}</h2>
        <p className="special-text">{block.texto}</p>
      </div>
      <button type="button" className="button secondary" onClick={share}>
        <Icon name="compartilhar" />
        {block.botao}
      </button>
      <p className="special-hint" role="status">{status}</p>
    </section>
  )
}
