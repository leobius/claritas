import { useState } from 'react'
import { useApp } from '../../app/context'
import { hourLabel } from '../../parish/reminders'
import { BLOCKED, useReminderSwitch } from '../../notifications/useReminderSwitch'
import { switchMoment, type MomentId } from '../../storage/routine'
import { PageHeader } from '../ui/PageHeader'

interface Props {
  readonly moment: MomentId
  readonly onDone: () => void
}

export function RoutineInvite({ moment, onDone }: Props) {
  const { routine, updateRoutine, replace } = useApp()
  const { blocked, change } = useReminderSwitch(false)
  const [accepted, setAccepted] = useState(false)
  const hour = hourLabel(routine.momentos[moment].hora)
  const accept = () =>
    void change(true, () => {
      updateRoutine((current) => switchMoment(current, moment, true))
      setAccepted(true)
    })
  return (
    <div className="page">
      <PageHeader
        showBack
        title={accepted ? 'Combinado' : 'Quer que a Claritas lembre você?'}
        intro={accepted ? `O aviso chega todo dia, às ${hour}.` : `Um aviso por dia, às ${hour}. Você muda ou desliga quando quiser.`}
      />
      <p className="summary-note" role="status">
        {blocked && BLOCKED}
      </p>
      <div className="routine-invite">
        <button type="button" className="button primary big" onClick={accepted ? onDone : accept}>
          {accepted ? 'Amém' : 'Sim, me lembre'}
        </button>
        <button type="button" className="button secondary big" onClick={accepted ? () => replace({ kind: 'rotina' }) : onDone}>
          {accepted ? 'Mudar o horário' : 'Agora não'}
        </button>
      </div>
    </div>
  )
}
