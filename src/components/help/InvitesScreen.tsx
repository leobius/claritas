import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { INVITES } from '../../share/invites'
import { useShareText } from '../../share/useShareText'
import { messageFor } from '../../together/messages'
import { nextMass } from '../../together/nextMass'
import { useMakeAppointment } from '../../together/useMakeAppointment'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'

interface CardProps {
  readonly text: string
  readonly label: string
  readonly onSend: () => void
}

function InviteItem({ text, label, onSend }: CardProps) {
  return (
    <li className="invite">
      <p>{text}</p>
      <button type="button" className="button secondary" onClick={onSend}>
        <Icon name="compartilhar" />
        {label}
      </button>
    </li>
  )
}

const MINUTE_MS = 60_000
const readMinute = () => Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS

export function InvitesScreen() {
  const { parish, prefs, todayKey, open } = useApp()
  const { message, send } = useShareText()
  const { status, make } = useMakeAppointment()
  const mass = nextMass(parish.missas, new Date(useClockValue(readMinute)))
  const mine = mass && messageFor({ tipo: 'missa', igreja: parish.lugar?.id ?? '', ...mass, de: prefs.name }, { todayKey, igreja: parish.nome })
  const inviteToMine = async () => {
    if (mass && mine && (await send('Chamar para a Santa Missa', mine))) await make({ tipo: 'missa', ...mass, com: '', lugar: parish.nome })
  }
  return (
    <div className="page">
      <PageHeader showBack title="Vem comigo" intro="Muita gente vai à Missa porque alguém chamou. Escolha uma mensagem e mude como quiser antes de mandar." />
      <ul className="invite-list">
        {mine && <InviteItem text={mine.split('\n')[0]} label="Chamar para a minha Missa" onSend={() => void inviteToMine()} />}
        {INVITES.map((invite) => (
          <InviteItem key={invite.id} text={invite.texto} label={invite.rotulo} onSend={() => void send(invite.rotulo, invite.texto)} />
        ))}
      </ul>
      <p className="summary-note" role="status">
        {[message, status].filter(Boolean).join(' ')}
      </p>
      {!mine && (
        <button type="button" className="button secondary" onClick={() => open({ kind: 'paroquia' })}>
          Guardar a hora da minha Missa
        </button>
      )}
    </div>
  )
}
