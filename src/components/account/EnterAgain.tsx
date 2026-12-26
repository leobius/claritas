import { useRef, useState, type FormEvent } from 'react'
import { FIELD_ERRORS } from '../../account/texts'
import { useArrival } from '../../app/useArrival'
import { useCloud, type SignInAgain } from '../../cloud/client'
import { PasswordField } from './fields'
import { GoogleButton } from './GoogleButton'
import { isFieldFailure, type Failure } from './useAccountTask'
import { useErrorFocus } from './useErrorFocus'

interface Props {
  readonly takesFocus?: boolean
  readonly isBusy: boolean
  readonly failure: Failure | null
  readonly onEnter: (again: SignInAgain) => void
}

export function EnterAgain({ takesFocus = false, isBusy, failure, onEnter }: Props) {
  const { session } = useCloud()
  const { form, seekError } = useErrorFocus(failure)
  const [password, setPassword] = useState('')
  const [wrong, setWrong] = useState('')
  const lead = useRef<HTMLParagraphElement>(null)
  useArrival(() => {
    if (takesFocus) lead.current?.focus()
  })
  const isAboutPassword = isFieldFailure(failure)
  const send = (event: FormEvent) => {
    event.preventDefault()
    if (!password) {
      setWrong(FIELD_ERRORS.senhaVazia)
      return seekError()
    }
    onEnter({ com: 'senha', senha: password })
  }
  return (
    <div className="account-form">
      <p ref={lead} tabIndex={-1} className="account-lead">
        Entre de novo{session.email && ` com ${session.email}`} para apagar. É só para ter certeza de que é você.
      </p>
      <p className="account-error" role="alert">
        {isAboutPassword ? '' : failure?.text}
      </p>
      <GoogleButton isBusy={isBusy} onClick={() => onEnter({ com: 'google' })} />
      <p className="account-or">ou, se você usa senha</p>
      <form ref={form} className="account-form" noValidate onSubmit={send}>
        <input type="hidden" autoComplete="username" value={session.email ?? ''} />
        <PasswordField
          value={password}
          error={wrong || (isAboutPassword ? failure?.text : '')}
          onType={(value) => {
            setPassword(value)
            setWrong('')
          }}
        />
        <button type="submit" className="button secondary danger wide" aria-disabled={isBusy}>
          {isBusy ? 'Um momento' : 'Entrar e apagar a conta'}
        </button>
      </form>
    </div>
  )
}
