import { useState } from 'react'
import { useBackHandler } from '../../app/backHandlers'
import { useCloud } from '../../cloud/client'
import { ForgottenPassword } from './ForgottenPassword'
import { GoogleButton } from './GoogleButton'
import { PasswordForm } from './PasswordForm'
import { isFieldFailure, useAccountTask } from './useAccountTask'

export type EnterMode = 'escolha' | 'entrar' | 'criar' | 'senha'

interface Props {
  readonly mode: EnterMode
  readonly onMode: (mode: EnterMode) => void
}

export function EnterOptions({ mode, onMode }: Props) {
  const { account } = useCloud()
  const { isBusy, failure, clear, run } = useAccountTask()
  const [email, setEmail] = useState('')
  const isNew = mode === 'criar'
  const go = (next: EnterMode) => {
    clear()
    onMode(next)
  }
  useBackHandler(mode !== 'escolha', () => go(mode === 'senha' ? 'entrar' : 'escolha'))

  if (mode === 'senha') return <ForgottenPassword email={email} onEmail={setEmail} onBack={() => go('entrar')} />

  const google = <GoogleButton isBusy={isBusy} onClick={() => void run(account.enterWithGoogle)} />
  const general = (
    <p className="account-error" role="alert">
      {isFieldFailure(failure) && mode !== 'escolha' ? '' : failure?.text}
    </p>
  )
  if (mode === 'escolha') {
    return (
      <div className="account-ways">
        {google}
        <button type="button" className="button secondary big wide" onClick={() => go('entrar')}>
          Usar e-mail e senha
        </button>
        {general}
      </div>
    )
  }
  return (
    <div className="account-ways">
      <PasswordForm
        key={mode}
        isNew={isNew}
        email={email}
        onEmail={setEmail}
        isBusy={isBusy}
        failure={failure}
        onEdit={clear}
        onSend={(address, password) => void run(() => (isNew ? account.createWithPassword : account.enterWithPassword)(address, password))}
      />
      {general}
      <div className="account-turns">
        <button type="button" className="button secondary small" onClick={() => go(isNew ? 'entrar' : 'criar')}>
          {isNew ? 'Já tenho conta' : 'Criar conta'}
        </button>
        {!isNew && (
          <button type="button" className="button secondary small" onClick={() => go('senha')}>
            Esqueci a senha
          </button>
        )}
      </div>
      <p className="account-or">ou</p>
      {google}
    </div>
  )
}
