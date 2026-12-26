import { useState, type ReactNode } from 'react'
import { ACCOUNT_REASON, DELETION_PENDING, SUSPENDED_TEXT, TOO_YOUNG } from '../../account/texts'
import { useApp } from '../../app/context'
import { useArrival } from '../../app/useArrival'
import { useCloud } from '../../cloud/client'
import type { Profile } from '../../cloud/contract'
import { PageHeader } from '../ui/PageHeader'
import { Icon } from '../ui/Icon'
import { CopyLine, CopyNotice } from './CopyPanel'
import { DeleteLine } from './DeleteLine'
import { EmailPanel } from './EmailPanel'
import { EnterOptions, type EnterMode } from './EnterOptions'
import { ProfileForm } from './ProfileForm'
import { ProfileNameLine } from './ProfileNameLine'
import { TooYoung } from './TooYoung'
import { useAccountTask } from './useAccountTask'
import { useErasing, wrongAccountText, type Erasing } from './useErasing'
import { useTooYoung } from './useTooYoung'

const ENTER_TITLES: Readonly<Record<EnterMode, string>> = {
  escolha: ACCOUNT_REASON.titulo,
  entrar: 'Entrar',
  criar: 'Criar conta',
  senha: 'Trocar a senha',
}

interface AccountPageProps {
  readonly title: string
  readonly intro?: string
  readonly headingKey?: string
  readonly children?: ReactNode
}

function AccountPage({ title, intro, headingKey, children }: AccountPageProps) {
  useArrival(() => window.scrollTo({ top: 0 }))
  return (
    <div className="page account-page">
      <PageHeader key={headingKey} showBack title={title} intro={intro} />
      {children}
    </div>
  )
}

function LeaveButton() {
  const { account } = useCloud()
  const { isBusy, failure, run } = useAccountTask()
  return (
    <>
      <button type="button" className="account-line" aria-disabled={isBusy} onClick={() => void run(account.leave)}>
        <strong>{isBusy ? 'Saindo' : 'Sair da conta'}</strong>
      </button>
      <p className="account-error" role="alert">
        {failure?.text}
      </p>
    </>
  )
}

function Outside({ notice }: { readonly notice: string }) {
  const [mode, setMode] = useState<EnterMode>('escolha')
  return (
    <AccountPage headingKey={mode} title={ENTER_TITLES[mode]} intro={mode === 'escolha' ? ACCOUNT_REASON.texto : undefined}>
      <p className="account-error" role="alert">
        {notice}
      </p>
      <EnterOptions mode={mode} onMode={setMode} />
      {mode === 'escolha' && <p className="account-hint">O app funciona do mesmo jeito sem conta. Ela só é necessária para o mural de orações e para guardar a cópia.</p>}
    </AccountPage>
  )
}

function TooYoungPage({ onDone }: { readonly onDone: () => void }) {
  return (
    <AccountPage title={TOO_YOUNG.titulo}>
      <TooYoung onDone={onDone} />
    </AccountPage>
  )
}

function WithoutProfile({ erasing }: { readonly erasing: Erasing }) {
  const { session } = useCloud()
  const isPending = session.deletion !== null
  return (
    <AccountPage headingKey={String(isPending)} title={isPending ? DELETION_PENDING.titulo : 'Falta pouco'}>
      {!isPending && <ProfileForm />}
      <div className="account-lines">
        <LeaveButton />
        <DeleteLine {...erasing} />
      </div>
    </AccountPage>
  )
}

interface InsideProps {
  readonly profile: Profile
  readonly email: string | null
  readonly erasing: Erasing
}

function Inside({ profile, email, erasing }: InsideProps) {
  const { open } = useApp()
  return (
    <AccountPage title="Sua conta" intro={email ?? undefined}>
      {profile.suspenso ? <p className="panel account-notice">{SUSPENDED_TEXT}</p> : <EmailPanel />}
      <CopyNotice />
      <div className="account-lines">
        <CopyLine />
        {!profile.suspenso && <ProfileNameLine current={profile.nome} />}
        <button type="button" className="account-line" onClick={() => open({ kind: 'termos' })}>
          <strong>Regras e privacidade</strong>
          <Icon name="avancar" />
        </button>
        <LeaveButton />
        <DeleteLine {...erasing} />
      </div>
    </AccountPage>
  )
}

function Closed() {
  return <AccountPage title="Sua conta" intro="Esta versão do app ainda não tem conta. Tudo o que você escreve fica guardado neste celular." />
}

export function AccountScreen() {
  const { back } = useApp()
  const { session } = useCloud()
  const isTooYoung = useTooYoung()
  const erasing = useErasing()
  if (session.status === 'desligada') return <Closed />
  if (isTooYoung) return <TooYoungPage onDone={back} />
  if (session.status === 'carregando') return <div className="page-waiting" />
  if (session.status === 'fora') return <Outside notice={wrongAccountText(erasing.failure)} />
  return session.profile ? <Inside profile={session.profile} email={session.email} erasing={erasing} /> : <WithoutProfile erasing={erasing} />
}
