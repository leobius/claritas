import { useState } from 'react'
import { INVITES, type Invite } from '../../share/invites'
import { shareText } from '../../share/shareText'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'

export function InvitesScreen() {
  const [message, setMessage] = useState('')
  const send = async (invite: Invite) => {
    const result = await shareText(invite.rotulo, invite.texto)
    if (result === 'copiado') setMessage('Mensagem copiada. É só colar na conversa.')
    if (result === 'falhou') setMessage('Não foi possível abrir o envio neste aparelho.')
  }
  return (
    <div className="page">
      <PageHeader showBack title="Vem comigo" intro="Muita gente vai à Missa porque alguém chamou. Escolha uma mensagem e mude como quiser antes de mandar." />
      <ul className="invite-list">
        {INVITES.map((invite) => (
          <li key={invite.id} className="invite">
            <p>{invite.texto}</p>
            <button type="button" className="button secondary" onClick={() => void send(invite)}>
              <Icon name="compartilhar" />
              {invite.rotulo}
            </button>
          </li>
        ))}
      </ul>
      <p className="summary-note" role="status">
        {message}
      </p>
    </div>
  )
}
