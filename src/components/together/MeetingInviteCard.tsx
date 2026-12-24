import { useEffect, useState } from 'react'
import { useApp } from '../../app/context'
import { loadDirectory, placeLabel } from '../../parish/directory'
import type { ChurchPlace } from '../../storage/parish'
import { dayWithHour } from '../../together/messages'
import type { MassInvite, RosaryInvite } from '../../together/types'
import { useMakeAppointment } from '../../together/useMakeAppointment'
import { hasPassed } from '../../together/when'

function useChurch(id: string): ChurchPlace | undefined {
  const [church, setChurch] = useState<ChurchPlace>()
  useEffect(() => {
    if (id === '') return
    let isCurrent = true
    loadDirectory()
      .then((directory) => isCurrent && setChurch(directory.find((entry) => entry.church.id === id)?.church))
      .catch((error: unknown) => console.error('A Igreja do convite não carregou', error))
    return () => {
      isCurrent = false
    }
  }, [id])
  return church
}

export function MeetingInviteCard({ invite }: { readonly invite: RosaryInvite | MassInvite }) {
  const { open, todayKey } = useApp()
  const isMass = invite.tipo === 'missa'
  const church = useChurch(isMass ? invite.igreja : '')
  const { status, make } = useMakeAppointment()
  const [isAccepted, setIsAccepted] = useState(false)
  const isPast = hasPassed(invite.dia, invite.hora)
  const accept = () => {
    setIsAccepted(true)
    void make({ tipo: invite.tipo, dia: invite.dia, hora: invite.hora, com: invite.de, lugar: church?.nome ?? '' })
  }
  return (
    <section className="panel intention-form">
      <p className="question-short">{dayWithHour(invite.dia, invite.hora, todayKey).replace(/^./, (first) => first.toUpperCase())}.</p>
      {church && (
        <p className="reading">
          <strong>{church.nome}</strong>
          <br />
          {placeLabel(church)}
        </p>
      )}
      <p className="path-note">{isMass ? 'Qualquer pessoa pode entrar e participar, também quem nunca foi. Não precisa saber as respostas.' : 'Cada um onde estiver, ou todos na mesma sala. São uns vinte minutos.'}</p>
      {isPast && <p className="path-note">Essa hora já passou.</p>}
      {!isPast && (
        <button type="button" className="button primary big" disabled={isAccepted} onClick={accept}>
          {isAccepted ? 'Combinado' : 'Vou, sim'}
        </button>
      )}
      <button type="button" className="button secondary" onClick={() => open(isMass ? { kind: 'caminho', id: 'primeira-vez' } : { kind: 'terco' })}>
        {isMass ? 'Nunca fui, ou faz tempo' : 'Como se reza o terço'}
      </button>
      <p className="summary-note" role="status">
        {status}
      </p>
    </section>
  )
}
