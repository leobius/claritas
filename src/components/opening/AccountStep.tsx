import { useEffect, useEffectEvent, useMemo, useState, type ReactNode } from 'react'
import { ACCOUNT_REASON, DELETION_PENDING, TOO_YOUNG } from '../../account/texts'
import { useBackHandler } from '../../app/backHandlers'
import { AppContext, useApp, type AppApi } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { useCopy } from '../../cloud/copyContext'
import type { CopyStatus } from '../../cloud/copySync'
import { OtherPerson } from '../account/CopyPanel'
import { DeleteLine } from '../account/DeleteLine'
import { EnterOptions, type EnterMode } from '../account/EnterOptions'
import { ProfileForm } from '../account/ProfileForm'
import { TermsScreen } from '../account/TermsScreen'
import { TooYoung } from '../account/TooYoung'
import { useErasing, wrongAccountText, type Erasing } from '../account/useErasing'
import { useTooYoung } from '../account/useTooYoung'
import { OpeningTitle } from './OpeningTitle'

const PATIENCE_MS = 8_000
const LOOKING: readonly CopyStatus[] = ['parada', 'salvando']

const TITLES: Readonly<Record<EnterMode, string>> = { escolha: ACCOUNT_REASON.titulo, entrar: 'Entrar', criar: 'Criar conta', senha: 'Trocar a senha' }

interface Props {
  readonly onDone: () => void
}

function Step({ title, children, below }: { readonly title: string; readonly children: ReactNode; readonly below?: ReactNode }) {
  return (
    <div className="opening-body account-step">
      <div className="opening-step">
        <OpeningTitle key={title}>{title}</OpeningTitle>
        {children}
      </div>
      {below}
    </div>
  )
}

function WithoutAccount({ onDone }: Props) {
  return (
    <button type="button" className="button secondary big" onClick={onDone}>
      Continuar sem conta
    </button>
  )
}

function Enter({ onDone, notice }: Props & { readonly notice: string }) {
  const [mode, setMode] = useState<EnterMode>('escolha')
  return (
    <Step title={TITLES[mode]} below={<WithoutAccount onDone={onDone} />}>
      {mode === 'escolha' && <p className="opening-text">{ACCOUNT_REASON.texto}</p>}
      <p className="account-error" role="alert">
        {notice}
      </p>
      <EnterOptions mode={mode} onMode={setMode} />
    </Step>
  )
}

function Complete({ onDone }: Props) {
  return (
    <Step title="Falta pouco">
      <ProfileForm />
      <button type="button" className="button secondary big wide" onClick={onDone}>
        Terminar depois
      </button>
    </Step>
  )
}

function Unfinished({ onDone, erasing }: Props & { readonly erasing: Erasing }) {
  return (
    <Step title={DELETION_PENDING.titulo}>
      <div className="account-lines">
        <DeleteLine {...erasing} />
      </div>
      <button type="button" className="button secondary big wide" onClick={onDone}>
        Terminar depois
      </button>
    </Step>
  )
}

function Bring({ onDone }: Props) {
  const { status } = useCopy()
  const isLooking = LOOKING.includes(status)
  const mustAnswer = status === 'outra-pessoa'
  const leave = useEffectEvent(onDone)

  useEffect(() => {
    if (mustAnswer) return
    const leaving = setTimeout(() => leave(), isLooking ? PATIENCE_MS : 0)
    return () => clearTimeout(leaving)
  }, [isLooking, mustAnswer])

  if (mustAnswer) {
    return (
      <Step title="Quase lá">
        <OtherPerson />
      </Step>
    )
  }
  return (
    <Step title="Procurando suas anotações">
      <p className="opening-text" role="status">
        É só um momento.
      </p>
    </Step>
  )
}

function CurrentStep({ onDone }: Props) {
  const { session } = useCloud()
  const isTooYoung = useTooYoung()
  const erasing = useErasing()
  if (isTooYoung) {
    return (
      <Step title={TOO_YOUNG.titulo}>
        <TooYoung onDone={onDone} />
      </Step>
    )
  }
  if (session.status === 'dentro') return <Bring onDone={onDone} />
  if (session.deletion) return <Unfinished onDone={onDone} erasing={erasing} />
  return session.status === 'sem-perfil' ? <Complete onDone={onDone} /> : <Enter onDone={onDone} notice={wrongAccountText(erasing.failure)} />
}

export function AccountStep({ onDone }: Props) {
  const app = useApp()
  const [isReading, setIsReading] = useState(false)
  useBackHandler(isReading, () => setIsReading(false))
  const inStep = useMemo<AppApi>(() => ({ ...app, open: (page) => (page.kind === 'termos' ? setIsReading(true) : app.open(page)) }), [app])
  const inTerms = useMemo<AppApi>(() => ({ ...app, back: () => setIsReading(false) }), [app])
  return (
    <>
      <div className="account-stage" hidden={isReading}>
        <AppContext value={inStep}>
          <CurrentStep onDone={onDone} />
        </AppContext>
      </div>
      {isReading && (
        <div className="account-reading">
          <AppContext value={inTerms}>
            <TermsScreen />
          </AppContext>
        </div>
      )}
    </>
  )
}
