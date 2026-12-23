import { useRef, useState, type FormEvent } from 'react'
import { INTENTION_PRAYERS } from '../../intentions/prayers'
import type { IntentionKind } from '../../intentions/types'
import { INTENTION_NAME_MAX, type NewIntention } from '../../storage/intentions'

const ISO_DAY_START = 5

interface Props {
  readonly onAdd: (input: NewIntention) => void
}

export function IntentionForm({ onAdd }: Props) {
  const [name, setName] = useState('')
  const [kind, setKind] = useState<IntentionKind>('querida')
  const [date, setDate] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (name.trim() === '') return field.current?.focus()
    onAdd({ nome: name, tipo: kind, dia: kind === 'partiu' && date ? date.slice(ISO_DAY_START) : undefined })
  }
  return (
    <form className="panel intention-form" onSubmit={submit}>
      <label className="name-field">
        <span>Por quem você quer rezar?</span>
        <input ref={field} type="text" value={name} maxLength={INTENTION_NAME_MAX} autoComplete="off" placeholder="Só o primeiro nome" onChange={(event) => setName(event.target.value)} />
      </label>
      <div className="sign-cloud" role="group" aria-label="O que essa pessoa está vivendo">
        {INTENTION_PRAYERS.map((prayer) => (
          <button key={prayer.id} type="button" className="filter-chip" aria-pressed={prayer.id === kind} onClick={() => setKind(prayer.id)}>
            {prayer.rotulo}
          </button>
        ))}
      </div>
      {kind === 'partiu' && (
        <label className="name-field">
          <span>Dia em que partiu (opcional)</span>
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
      )}
      <button type="submit" className="button primary big">
        Rezar agora
      </button>
    </form>
  )
}
