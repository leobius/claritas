import { useState, type FormEvent } from 'react'
import { useApp } from '../../app/context'
import { useShareText } from '../../share/useShareText'
import { NAME_MAX } from '../../storage/preferences'
import { messageFor } from '../../together/messages'
import { useMakeAppointment } from '../../together/useMakeAppointment'
import { hasPassed } from '../../together/when'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'

const USUAL_HOUR = '20:00'

export function RosaryTogetherScreen() {
  const { prefs, todayKey } = useApp()
  const { message, send } = useShareText()
  const { status, make } = useMakeAppointment()
  const [dia, setDia] = useState(todayKey)
  const [hora, setHora] = useState(USUAL_HOUR)
  const [com, setCom] = useState('')
  const [isLate, setIsLate] = useState(false)
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const isOver = hasPassed(dia, hora)
    setIsLate(isOver)
    if (isOver) return
    if (!(await send('Chamar para o terço', messageFor({ tipo: 'terco', dia, hora, de: prefs.name }, { todayKey })))) return
    await make({ tipo: 'terco', dia, hora, com, lugar: '' })
  }
  return (
    <div className="page">
      <PageHeader showBack title="O terço na mesma hora" intro="Na sala com a família, ou cada um na sua casa. São uns vinte minutos." />
      <form className="panel intention-form" onSubmit={(event) => void submit(event)}>
        <label className="name-field">
          <span>Que dia?</span>
          <input type="date" required min={todayKey} value={dia} onChange={(event) => setDia(event.target.value)} />
        </label>
        <label className="name-field">
          <span>A que horas?</span>
          <input type="time" required value={hora} onChange={(event) => setHora(event.target.value)} />
        </label>
        <label className="name-field">
          <span>Com quem? (opcional)</span>
          <input type="text" value={com} maxLength={NAME_MAX} autoComplete="off" onChange={(event) => setCom(event.target.value)} />
        </label>
        <button type="submit" className="button primary big">
          <Icon name="compartilhar" />
          Mandar o convite
        </button>
        <p className="summary-note" role="status">
          {isLate ? 'Essa hora já passou. Escolha outra.' : [message, status].filter(Boolean).join(' ')}
        </p>
      </form>
    </div>
  )
}
