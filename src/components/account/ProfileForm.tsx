import { useState, type FormEvent } from 'react'
import { birthKey, checkBirth, nameError, type BirthParts } from '../../account/form'
import { CONSENT, FIELD_ERRORS } from '../../account/texts'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { LIMITS, TERMS_VERSION } from '../../cloud/contract'
import { cloudErrorCode } from '../../cloud/errors'
import { todayKey } from '../../liturgy/dates'
import { cleanName } from '../../storage/preferences'
import { BirthField } from './BirthField'
import { ConsentBox } from './ConsentBox'
import { Field } from './Field'
import { useAccountTask } from './useAccountTask'
import { useErrorFocus } from './useErrorFocus'

const NO_ERRORS = { nome: '', nascimento: '', termos: '', consentimento: '' }

function firstError(nome: string, birth: string, isAccepted: boolean, isAuthorized: boolean): Partial<typeof NO_ERRORS> {
  const wrongName = nameError(nome)
  if (wrongName) return { nome: wrongName }
  if (checkBirth(birth, todayKey()) === 'invalida') return { nascimento: FIELD_ERRORS.nascimento }
  if (!isAccepted) return { termos: FIELD_ERRORS.termos }
  return isAuthorized ? {} : { consentimento: FIELD_ERRORS.consentimento }
}

export function ProfileForm() {
  const { prefs, open } = useApp()
  const { account } = useCloud()
  const { isBusy, failure, clear, run } = useAccountTask()
  const { form, seekError } = useErrorFocus(failure)
  const [nome, setNome] = useState(prefs.name)
  const [birth, setBirth] = useState<BirthParts>({ dia: '', mes: '', ano: '' })
  const [isAccepted, setIsAccepted] = useState(false)
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [errors, setErrors] = useState(NO_ERRORS)
  const isAboutName = failure?.code === 'texto-invalido'

  const fix = (key: keyof typeof NO_ERRORS) => {
    setErrors((current) => ({ ...current, [key]: '' }))
    clear()
  }

  const save = async (nascimento: string) => {
    try {
      await account.saveProfile({ nome: cleanName(nome), nascimento, termos: TERMS_VERSION, autorizaFe: isAuthorized || undefined })
    } catch (error) {
      if (cloudErrorCode(error) !== 'idade') throw error
      account.refuseAge()
    }
  }

  const send = (event: FormEvent) => {
    event.preventDefault()
    const nascimento = birthKey(birth)
    if (checkBirth(nascimento, todayKey()) === 'cedo') return account.refuseAge()
    const found = { ...NO_ERRORS, ...firstError(nome, nascimento, isAccepted, isAuthorized) }
    setErrors(found)
    if (Object.values(found).some(Boolean)) return seekError()
    void run(() => save(nascimento))
  }

  return (
    <form ref={form} className="account-form" noValidate onSubmit={send}>
      <Field
        label="Seu nome no mural"
        hint="Pode ser só o primeiro. Quem tem conta vê este nome."
        type="text"
        autoComplete="given-name"
        maxLength={LIMITS.nome.max}
        value={nome}
        error={errors.nome || (isAboutName ? failure.text : '')}
        onType={(value) => {
          setNome(value)
          fix('nome')
        }}
      />
      <BirthField
        value={birth}
        error={errors.nascimento}
        onChange={(value) => {
          setBirth(value)
          fix('nascimento')
        }}
      />
      <ConsentBox
        isChecked={isAccepted}
        error={errors.termos}
        text={CONSENT.regras}
        onToggle={(value) => {
          setIsAccepted(value)
          fix('termos')
        }}
      >
        <button type="button" className="button secondary small" onClick={() => open({ kind: 'termos' })}>
          Ler as regras
        </button>
      </ConsentBox>
      <ConsentBox
        isStrong
        isChecked={isAuthorized}
        error={errors.consentimento}
        text={CONSENT.sensivel}
        onToggle={(value) => {
          setIsAuthorized(value)
          fix('consentimento')
        }}
      >
        <p>{CONSENT.porque}</p>
      </ConsentBox>
      <button type="submit" className="button primary big wide" aria-disabled={isBusy}>
        {isBusy ? 'Um momento' : 'Pronto'}
      </button>
      <p className="account-error" role="alert">
        {isAboutName ? '' : failure?.text}
      </p>
    </form>
  )
}
