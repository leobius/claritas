import { useRef, useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { WEEKDAY_SHORT } from '../../liturgy/format'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import { massLabel } from '../../parish/reminders'
import { addMassTime, MASS_TIMES_MAX, removeMassTime } from '../../storage/parish'
import { Icon } from '../ui/Icon'

function NewMassTime({ onDone }: { readonly onDone: () => void }) {
  const { updateParish } = useApp()
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    updateParish((parish) => addMassTime(parish, { dia, hora }))
    onDone()
  }
  return (
    <form className="mass-time-form" onSubmit={submit}>
      <div className="mass-days" role="group" aria-label="Dia da Santa Missa">
        {WEEKDAY_SHORT.map((label, index) => (
          <button key={label} type="button" className="filter-chip" aria-label={WEEKDAY_NAMES[index]} aria-pressed={index === dia} onClick={() => setDia(index)}>
            {label}
          </button>
        ))}
      </div>
      <label className="name-field">
        <span>A que horas?</span>
        <input type="time" required value={hora} onChange={(event) => setHora(event.target.value)} />
      </label>
      <button type="submit" className="button primary">
        Guardar esta Missa
      </button>
    </form>
  )
}

export function MassTimes() {
  const { parish, updateParish } = useApp()
  const [adding, setAdding] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const settle = () => {
    setAdding(false)
    heading.current?.focus({ preventScroll: true })
  }
  const isOpen = adding || parish.missas.length === 0
  return (
    <section className="panel parish-masses">
      <h2 ref={heading} tabIndex={-1} className="panel-title">{parish.missas.length === 0 ? 'Em qual Missa você vai?' : 'A sua Missa'}</h2>
      {parish.missas.length > 0 && (
        <ul className="mass-times">
          {parish.missas.map((time) => (
            <li key={massLabel(time)}>
              <strong>{massLabel(time)}</strong>
              <button type="button" className="icon-button small" aria-label={`Tirar ${massLabel(time)}`} onClick={() => {
                  updateParish((current) => removeMassTime(current, time))
                  settle()
                }}>
                <Icon name="fechar" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {isOpen && <NewMassTime onDone={settle} />}
      {!isOpen && parish.missas.length < MASS_TIMES_MAX && (
        <button type="button" className="button secondary" onClick={() => setAdding(true)}>
          Juntar outra Missa
        </button>
      )}
      <p className="path-note">Em feriados e festas o horário muda. Na dúvida, confirme com a paróquia.</p>
    </section>
  )
}
