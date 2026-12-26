import { useId } from 'react'
import type { BirthParts } from '../../account/form'
import { FieldError } from './Field'

const PARTS = [
  { key: 'dia', label: 'Dia', size: 2, autoComplete: 'bday-day' },
  { key: 'mes', label: 'Mês', size: 2, autoComplete: 'bday-month' },
  { key: 'ano', label: 'Ano', size: 4, autoComplete: 'bday-year' },
] as const

interface Props {
  readonly value: BirthParts
  readonly error: string
  readonly onChange: (value: BirthParts) => void
}

export function BirthField({ value, error, onChange }: Props) {
  const id = useId()
  return (
    <fieldset className={['account-field', 'account-birth', error && 'is-wrong'].filter(Boolean).join(' ')} aria-describedby={`${id}-dica ${id}-erro`}>
      <legend>Quando você nasceu</legend>
      <p id={`${id}-dica`} className="account-hint">
        Só para conferir a idade. A data não fica guardada.
      </p>
      <div className="account-birth-parts">
        {PARTS.map(({ key, label, size, autoComplete }) => (
          <label key={key} className={`is-${key}`}>
            <span>{label}</span>
            <input
              type="text"
              inputMode="numeric"
              autoComplete={autoComplete}
              maxLength={size}
              value={value[key]}
              aria-invalid={Boolean(error)}
              onChange={(event) => onChange({ ...value, [key]: event.target.value.replace(/\D/g, '') })}
            />
          </label>
        ))}
      </div>
      <FieldError id={`${id}-erro`}>{error}</FieldError>
    </fieldset>
  )
}
