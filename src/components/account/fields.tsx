import { useState } from 'react'
import { Field } from './Field'

interface Props {
  readonly value: string
  readonly error?: string
  readonly onType: (value: string) => void
}

export function EmailField(props: Props) {
  return <Field {...props} label="E-mail" type="email" inputMode="email" autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" />
}

interface PasswordProps extends Props {
  readonly isNew?: boolean
  readonly hint?: string
}

export function PasswordField({ isNew = false, ...props }: PasswordProps) {
  const [isShown, setIsShown] = useState(false)
  return (
    <Field
      {...props}
      label="Senha"
      type={isShown ? 'text' : 'password'}
      autoComplete={isNew ? 'new-password' : 'current-password'}
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint="go"
      action={
        <button type="button" className="account-reveal" aria-label={isShown ? 'Esconder a senha' : 'Mostrar a senha'} onClick={() => setIsShown((shown) => !shown)}>
          {isShown ? 'Esconder' : 'Mostrar'}
        </button>
      }
    />
  )
}
