import { useState, type FormEvent } from 'react'
import { nameError } from '../../account/form'
import { useCloud } from '../../cloud/client'
import { LIMITS } from '../../cloud/contract'
import { cleanName } from '../../storage/preferences'
import { AccountLine } from './AccountLine'
import { Field } from './Field'
import { useAccountTask } from './useAccountTask'
import { useErrorFocus } from './useErrorFocus'

function NameForm({ current }: { readonly current: string }) {
  const { account } = useCloud()
  const { isBusy, failure, clear, run } = useAccountTask()
  const { form, seekError } = useErrorFocus(failure)
  const [nome, setNome] = useState(current)
  const [wrong, setWrong] = useState('')
  const isChanged = cleanName(nome) !== current

  const save = async (event: FormEvent) => {
    event.preventDefault()
    const line = event.currentTarget.closest('details')
    const found = nameError(nome)
    setWrong(found)
    if (found) return seekError()
    if (!isChanged || (await run(() => account.saveProfile({ nome: cleanName(nome) }))) !== null) return
    line?.removeAttribute('open')
    line?.querySelector('summary')?.focus()
  }

  return (
    <form ref={form} className="account-form" noValidate onSubmit={(event) => void save(event)}>
      <Field
        label="Outro nome"
        type="text"
        autoComplete="given-name"
        maxLength={LIMITS.nome.max}
        value={nome}
        error={wrong || failure?.text}
        onType={(value) => {
          setNome(value)
          setWrong('')
          clear()
        }}
      />
      <button type="submit" className="button primary wide" aria-disabled={isBusy || !isChanged}>
        Salvar o nome
      </button>
    </form>
  )
}

export function ProfileNameLine({ current }: { readonly current: string }) {
  return (
    <AccountLine title="Seu nome no mural" value={current}>
      <NameForm key={current} current={current} />
    </AccountLine>
  )
}
