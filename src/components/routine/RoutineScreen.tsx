import { useApp } from '../../app/context'
import { BLOCKED, useReminderSwitch } from '../../notifications/useReminderSwitch'
import { MOMENT_IDS, setDiscreet } from '../../storage/routine'
import { MassReminder } from '../parish/MassReminder'
import { PageHeader } from '../ui/PageHeader'
import { SwitchRow } from '../ui/SwitchRow'
import { MomentSettings } from './MomentSettings'

function MassPart() {
  const { parish, open } = useApp()
  if (parish.missas.length > 0) return <MassReminder />
  return (
    <button type="button" className="button secondary" onClick={() => open({ kind: 'paroquia' })}>
      Escolher a minha Missa
    </button>
  )
}

export function RoutineScreen() {
  const { routine, updateRoutine } = useApp()
  const isAnyOn = MOMENT_IDS.some((id) => routine.momentos[id].ligado)
  const { blocked, change } = useReminderSwitch(isAnyOn)
  return (
    <div className="page">
      <PageHeader showBack title="Meu dia com Deus" intro="Escolha quando quer um lembrete para rezar. Comece por um só." />
      <p className="summary-note" role="status">
        {blocked && BLOCKED}
      </p>
      <ul className="routine-moments">
        {MOMENT_IDS.map((id) => (
          <MomentSettings key={id} id={id} onSwitch={change} />
        ))}
      </ul>
      <section className="routine-block">
        <h2 className="group-title">A Santa Missa</h2>
        <MassPart />
      </section>
      <section className="routine-block">
        <h2 className="group-title">Na tela do celular</h2>
        <SwitchRow
          checked={routine.discreto}
          title="Lembrete discreto"
          detail="Mostra só “Um momento para você”, sem falar de oração."
          onToggle={() => updateRoutine((current) => setDiscreet(current, !current.discreto))}
        />
      </section>
      <p className="path-note">O aviso pode chegar uns minutos depois da hora. Se você passar um mês sem abrir a Claritas, os avisos de oração param.</p>
    </div>
  )
}
