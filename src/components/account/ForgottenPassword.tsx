import { useState, type FormEvent } from 'react'
import { emailError } from '../../account/form'
import { useCloud } from '../../cloud/client'
import { EmailField } from './fields'
import { useAccountTask } from './useAccountTask'
import { useErrorFocus } from './useErrorFocus'

interface Props {
  readonly email: string
  readonly onEmail: (email: string) => void
  readonly onBack: () => void
}

export function ForgottenPassword({ email, onEmail, onBack }: Props) {
  const { account } = useCloud()
  const { isBusy, failure, clear, run } = useAccountTask()
  const { form, seekError } = useErrorFocus(failure)
  const [wrong, setWrong] = useState('')
  const [isSent, setIsSent] = useState(false)

  const send = async (event: FormEvent) => {
    event.preventDefault()
    const found = emailError(email)
    setWrong(found)
    if (found) return seekError()
    if ((await run(() => account.sendNewPassword(email.trim()))) === null) setIsSent(true)
  }

  if (isSent) {
    return (
      <div className="account-form" role="status">
        <p className="account-lead">Se existe uma conta com {email.trim()}, o link para trocar a senha chega em alguns minutos.</p>
        <p className="account-hint">Não chegou? Olhe também na caixa de spam.</p>
        <button type="button" className="button primary big wide" onClick={onBack}>
          Voltar para entrar
        </button>
      </div>
    )
  }
  return (
    <form ref={form} className="account-form" noValidate onSubmit={(event) => void send(event)}>
      <p className="account-lead">Escreva o e-mail da conta. Mandamos um link para você escolher outra senha.</p>
      <EmailField
        value={email}
        error={wrong || failure?.text}
        onType={(value) => {
          onEmail(value)
          setWrong('')
          clear()
        }}
      />
      <button type="submit" className="button primary big wide" aria-disabled={isBusy}>
        {isBusy ? 'Um momento' : 'Mandar o link'}
      </button>
      <button type="button" className="button secondary big wide" onClick={onBack}>
        Voltar
      </button>
    </form>
  )
}
