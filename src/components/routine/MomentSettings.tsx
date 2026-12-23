import { useApp } from '../../app/context'
import { WEEKDAY_SHORT } from '../../liturgy/format'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import { momentDetail, MOMENT_LABELS, momentSky } from '../../routine/labels'
import { ROSARY_HOURS, setMomentHour, switchMoment, toggleMomentDay, type MomentId } from '../../storage/routine'
import { Horizon } from '../prayers/Horizon'
import { Segmented } from '../ui/Segmented'
import { SwitchRow } from '../ui/SwitchRow'

type RosaryTime = keyof typeof ROSARY_HOURS

const NOON = '12:00'

const ROSARY_TIMES: readonly { readonly id: RosaryTime; readonly label: string }[] = [
  { id: 'manha', label: 'De manhã' },
  { id: 'noite', label: 'Antes de dormir' },
]

function RosaryTimes({ hora, onChange }: { readonly hora: string; readonly onChange: (hora: string) => void }) {
  const current: RosaryTime = hora < NOON ? 'manha' : 'noite'
  const choose = (time: RosaryTime) => {
    if (time !== current) onChange(ROSARY_HOURS[time])
  }
  return <Segmented label="Quando rezar o terço" options={ROSARY_TIMES} value={current} onChange={choose} />
}

function MomentDetails({ id }: { readonly id: MomentId }) {
  const { routine, updateRoutine } = useApp()
  const { hora, dias } = routine.momentos[id]
  const { titulo } = MOMENT_LABELS[id]
  const setHour = (value: string) => updateRoutine((current) => setMomentHour(current, id, value))
  return (
    <div className="moment-details">
      {id === 'terco' && <RosaryTimes hora={hora} onChange={setHour} />}
      <label className="name-field moment-hour">
        <span>Horário</span>
        <input type="time" required aria-label={`Horário: ${titulo}`} value={hora} onChange={(event) => setHour(event.target.value)} />
      </label>
      <div className="mass-days" role="group" aria-label={`Dias: ${titulo}`}>
        {WEEKDAY_SHORT.map((label, day) => (
          <button key={label} type="button" className="filter-chip" aria-label={WEEKDAY_NAMES[day]} aria-pressed={dias.includes(day)} onClick={() => updateRoutine((current) => toggleMomentDay(current, id, day))}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

interface Props {
  readonly id: MomentId
  readonly onSwitch: (isOn: boolean, apply: (isOn: boolean) => void) => Promise<void>
}

export function MomentSettings({ id, onSwitch }: Props) {
  const { routine, updateRoutine } = useApp()
  const setting = routine.momentos[id]
  const { ligado } = setting
  const toggle = () => void onSwitch(!ligado, (isOn) => updateRoutine((current) => switchMoment(current, id, isOn)))
  const sky = momentSky(setting)
  return (
    <li>
      <div className={`routine-sky sky-${sky}`}>
        <Horizon sky={sky} />
        <SwitchRow checked={ligado} title={MOMENT_LABELS[id].titulo} detail={momentDetail(id, setting)} onToggle={toggle} />
      </div>
      {ligado && <MomentDetails id={id} />}
    </li>
  )
}
