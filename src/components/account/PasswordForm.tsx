import { useState, type FormEvent } from 'react'
import { emailError, newPasswordError } from '../../account/form'
import { FIELD_ERRORS, PASSWORD_MIN } from '../../account/texts'
import type { CloudErrorCode } from '../../cloud/errors'
import { EmailField, PasswordField } from './fields'
import { ON_EMAIL, ON_PASSWORD, type Failure } from './useAccountTask'
import { useErrorFocus } from './useErrorFocus'

interface Props {
  readonly isNew: boolean
  readonly email: string
  readonly onEmail: (email: string) => void
  readonly isBusy: boolean
  readonly failure: Failure | null
  readonly onEdit: () => void
  readonly onSend: (email: string, password: string) => void
}

export function PasswordForm({ isNew, email, onEmail, isBusy, failure, onEdit, onSend }: Props) {
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ email: '', password: '' })
  const { form, seekError } = useErrorFocus(failure)
  const failed = (codes: readonly CloudErrorCode[]) => (failure && codes.includes(failure.code) ? failure.text : '')

  const send = (event: FormEvent) => {
    event.preventDefault()
    const found = { email: emailError(email), password: isNew ? newPasswordError(password) : password ? '' : FIELD_ERRORS.senhaVazia }
    setErrors(found)
    if (found.email || found.password) return seekError()
    onSend(email.trim(), password)
  }

  return (
    <form ref={form} className="account-form" noValidate onSubmit={send}>
      <EmailField
        value={email}
        error={errors.email || failed(ON_EMAIL)}
        onType={(value) => {
          onEmail(value)
          setErrors((current) => ({ ...current, email: '' }))
          onEdit()
        }}
      />
      <PasswordField
        isNew={isNew}
        value={password}
        hint={isNew ? `Pelo menos ${PASSWORD_MIN} letras ou números.` : undefined}
        error={errors.password || failed(ON_PASSWORD)}
        onType={(value) => {
          setPassword(value)
          setErrors((current) => ({ ...current, password: '' }))
          onEdit()
        }}
      />
      <button type="submit" className="button primary big wide" aria-disabled={isBusy}>
        {isBusy ? 'Um momento' : isNew ? 'Criar conta' : 'Entrar'}
      </button>
    </form>
  )
}
