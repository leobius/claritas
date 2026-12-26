import { useApp } from '../../app/context'
import { BLOCKED, useReminderSwitch } from '../../notifications/useReminderSwitch'
import { setReminder } from '../../storage/parish'
import { SwitchRow } from '../ui/SwitchRow'

export function MassReminder() {
  const { parish, updateParish } = useApp()
  const { blocked, change } = useReminderSwitch(parish.lembrar)
  const toggle = () => void change(!parish.lembrar, (isOn) => updateParish((current) => setReminder(current, isOn)))
  return (
    <section className="parish-reminder">
      <SwitchRow checked={parish.lembrar} title="Lembrar da Santa Missa" detail="Umas duas horas antes. Se for cedo, na noite anterior." onToggle={toggle} />
      <p className="summary-note" role="status">
        {blocked && BLOCKED}
      </p>
    </section>
  )
}
