import { useId, type ReactNode } from 'react'
import { FieldError } from './Field'

interface Props {
  readonly isChecked: boolean
  readonly error: string
  readonly text: string
  readonly isStrong?: boolean
  readonly onToggle: (isChecked: boolean) => void
  readonly children?: ReactNode
}

export function ConsentBox({ isChecked, error, text, isStrong = false, onToggle, children }: Props) {
  const id = useId()
  return (
    <div className={['account-consent', isStrong && 'is-strong', error && 'is-wrong'].filter(Boolean).join(' ')}>
      <label>
        <input type="checkbox" checked={isChecked} aria-invalid={Boolean(error)} aria-describedby={`${id}-mais ${id}-erro`} onChange={(event) => onToggle(event.target.checked)} />
        <span>{text}</span>
      </label>
      <div id={`${id}-mais`} className="account-consent-more">
        {children}
      </div>
      <FieldError id={`${id}-erro`}>{error}</FieldError>
    </div>
  )
}
