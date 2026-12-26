import { useSyncExternalStore, type ReactNode } from 'react'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { MIN_AGE, type Profile } from '../../cloud/contract'
import { accountKey, draftStore } from '../../wall/drafts'
import { KEPT_DRAFT } from '../../wall/texts'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { WallWaiting } from './WallWaiting'

function AskAFriend() {
  const { open } = useApp()
  return (
    <button type="button" className="button secondary" onClick={() => open({ kind: 'pedir-oracao' })}>
      Pedir oração a um amigo
    </button>
  )
}

function Closed() {
  return (
    <section className="wall-door">
      <h2>O mural ainda não abriu</h2>
      <p>Enquanto isso, você pode pedir oração a quem você conhece.</p>
      <AskAFriend />
    </section>
  )
}

function useHasDraft(): boolean {
  const { session } = useCloud()
  const read = () => draftStore.hasText(accountKey(session))
  return useSyncExternalStore(draftStore.subscribe, read, read)
}

function Invite({ hasAccount }: { readonly hasAccount: boolean }) {
  const { open } = useApp()
  const hasDraft = useHasDraft()
  return (
    <section className="wall-door">
      <span className="wall-door-icon">
        <Icon name="maos" />
      </span>
      <h2>{hasAccount ? 'Falta pouco' : 'Um lugar para pedir oração'}</h2>
      {hasAccount ? (
        <p>Diga como você quer que chamem você, e o mural abre.</p>
      ) : (
        <>
          <p>Um emprego que não vem, uma prova, alguém doente em casa. Você conta no mural, e outras pessoas rezam.</p>
          <p>Você também reza por elas. "Orai uns pelos outros", pede São Tiago (Tg 5,16).</p>
        </>
      )}
      {hasDraft && (
        <p>
          <strong>{KEPT_DRAFT}</strong>
        </p>
      )}
      <div className="wall-door-actions">
        <button type="button" className="button primary big" onClick={() => open({ kind: 'conta' })}>
          {hasAccount ? 'Completar a conta' : 'Entrar ou criar conta'}
        </button>
        {!hasAccount && <AskAFriend />}
      </div>
      {!hasAccount && <p className="path-note">O mural é para quem tem {MIN_AGE} anos ou mais.</p>}
    </section>
  )
}

interface Props {
  readonly title: string
  readonly children: (me: Profile) => ReactNode
}

export function WallDoor({ title, children }: Props) {
  const { session } = useCloud()
  if (session.status === 'dentro' && session.profile) return children(session.profile)
  return (
    <div className="page wall-page">
      <PageHeader showBack title={title} />
      {session.status === 'desligada' && <Closed />}
      {(session.status === 'fora' || session.status === 'sem-perfil') && <Invite hasAccount={session.status === 'sem-perfil'} />}
      {(session.status === 'carregando' || session.status === 'dentro') && <WallWaiting />}
    </div>
  )
}
