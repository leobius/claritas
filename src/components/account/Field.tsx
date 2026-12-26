import { useId, type ComponentProps, type ReactNode } from 'react'

interface Props extends Omit<ComponentProps<'input'>, 'id' | 'onChange' | 'ref'> {
  readonly label: string
  readonly hint?: string
  readonly error?: string
  readonly onType: (value: string) => void
  readonly action?: ReactNode
}

export function FieldError({ id, children }: { readonly id: string; readonly children?: string }) {
  return (
    <p id={id} className="account-error" role="alert">
      {children}
    </p>
  )
}

export function Field({ label, hint, error, onType, action, ...input }: Props) {
  const id = useId()
  return (
    <div className={['account-field', error && 'is-wrong'].filter(Boolean).join(' ')}>
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p id={`${id}-dica`} className="account-hint">
          {hint}
        </p>
      )}
      <div className="account-input">
        <input
          {...input}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={[hint && `${id}-dica`, `${id}-erro`].filter(Boolean).join(' ')}
          onChange={(event) => onType(event.target.value)}
        />
        {action}
      </div>
      <FieldError id={`${id}-erro`}>{error}</FieldError>
    </div>
  )
}
