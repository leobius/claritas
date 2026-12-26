import { savedAtLabel } from '../../account/savedAt'
import { ACCOUNT_REASON } from '../../account/texts'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { useCopy } from '../../cloud/copyContext'
import type { CopyStatus } from '../../cloud/copySync'
import { Icon } from '../ui/Icon'

const NEEDS_ATTENTION: Readonly<Partial<Record<CopyStatus, string>>> = {
  'outra-pessoa': 'Falta escolher o que fazer com as anotações. Toque para ver.',
  separada: 'As anotações deste celular não vão para a conta.',
  'grande-demais': 'As anotações novas não couberam na conta. Toque para ver.',
  'sem-espaco': 'O celular está sem espaço para as anotações da conta. Toque para ver.',
  'versao-nova': 'Atualize o app para trazer as anotações da conta.',
  ilegivel: 'As anotações da conta não abriram. Toque para ver.',
}

function useDetail(): string {
  const { session } = useCloud()
  const { status, savedAt } = useCopy()
  if (session.deletion) return 'Falta terminar de apagar.'
  if (session.status === 'sem-perfil') return 'Falta pouco para terminar.'
  if (!session.profile) return `${ACCOUNT_REASON.titulo}.`
  const attention = NEEDS_ATTENTION[status]
  if (attention) return attention
  if (!session.isEmailConfirmed && !session.profile.suspenso) return `${session.profile.nome}. Falta confirmar o e-mail.`
  return savedAt ? `${session.profile.nome}. Última cópia: ${savedAtLabel(savedAt)}.` : session.profile.nome
}

export function AccountRow() {
  const { open } = useApp()
  const { session } = useCloud()
  const detail = useDetail()
  if (session.status === 'desligada') return null
  return (
    <button type="button" className="panel account-row" onClick={() => open({ kind: 'conta' })}>
      <span>
        <strong>Sua conta</strong>
        <small>{detail}</small>
      </span>
      <Icon name="avancar" />
    </button>
  )
}
