import { useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import type { ModerationInput, Profile, Reported } from '../../cloud/contract'
import { failureText } from '../../wall/failures'
import { withoutIntention } from '../../wall/state'
import { wallStore } from '../../wall/store'
import { reasonLabel } from '../../wall/texts'
import { askedWhen } from '../../wall/words'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { ConfirmSheet } from './ConfirmSheet'
import { WallFailure } from './Feed'
import { leaveItem } from './leaveItem'
import { useRemote } from './useRemote'
import { WallDoor } from './WallDoor'
import { WallNotice } from './WallNotice'
import { WallWaiting } from './WallWaiting'

const TITLE = 'Denúncias'

type Decision = ModerationInput['decisao']

const DONE: Readonly<Record<Decision, string>> = {
  manter: 'Continua no mural, e a denúncia foi arquivada.',
  apagar: 'Saiu do mural.',
  suspender: 'Saiu do mural, e a pessoa não escreve mais aqui.',
}

interface CaseProps {
  readonly item: Reported
  readonly onDecided: (decision: Decision) => void
}

function Case({ item, onDecided }: CaseProps) {
  const { todayKey } = useApp()
  const { wall } = useCloud()
  const row = useRef<HTMLLIElement>(null)
  const [asking, setAsking] = useState<Exclude<Decision, 'manter'> | null>(null)
  const { alvo, id, texto, autorNome, semNome, criadaEm, denuncias, razoes, motivos } = item
  const kind = alvo === 'intencao' ? 'Pedido' : 'Comentário'
  const decide = (decisao: Decision) => wall.moderate({ alvo, id, decisao })
  const finish = (decisao: Decision) => {
    leaveItem(row.current, () => {
      wallStore.tell(DONE[decisao])
      onDecided(decisao)
    })
  }
  const keep = async () => {
    try {
      await decide('manter')
      finish('manter')
    } catch (error) {
      wallStore.tell(failureText(error, 'moderar'))
    }
  }
  return (
    <li ref={row} className="wall-case">
      <div className="wall-who">
        <h2 tabIndex={-1}>
          {kind} de {autorNome}
        </h2>
        <time dateTime={criadaEm}>{askedWhen(criadaEm, todayKey)}</time>
      </div>
      {semNome && <p className="wall-hint">No mural aparece sem nome. Só quem modera vê quem escreveu.</p>}
      <p className="wall-text">{texto}</p>
      <p className="wall-reasons" data-urgent={razoes.includes('perigo') || undefined}>
        <strong>{denuncias === 1 ? '1 denúncia:' : `${denuncias} denúncias:`}</strong> {razoes.map((reason) => reasonLabel(reason).toLowerCase()).join(', ')}
      </p>
      {motivos.map((motivo) => (
        <blockquote key={motivo} className="wall-motive">
          {motivo}
        </blockquote>
      ))}
      <div className="wall-decisions">
        <button type="button" className="button secondary" onClick={() => void keep()}>
          Manter
        </button>
        <button type="button" className="button secondary danger" onClick={() => setAsking('apagar')}>
          Tirar
        </button>
        <button type="button" className="button secondary danger" onClick={() => setAsking('suspender')}>
          Tirar e suspender {autorNome}
        </button>
      </div>
      {asking && (
        <ConfirmSheet
          title={asking === 'apagar' ? `Tirar este ${kind.toLowerCase()}?` : `Suspender ${autorNome}?`}
          text={asking === 'apagar' ? 'Ele some para todos, e não dá para trazer de volta.' : `O ${kind.toLowerCase()} some para todos, e ${autorNome} não escreve mais no mural.`}
          confirmLabel={asking === 'apagar' ? 'Tirar' : 'Suspender'}
          task="moderar"
          work={() => decide(asking)}
          onDone={() => finish(asking)}
          onClose={() => setAsking(null)}
        />
      )}
    </li>
  )
}

function Cases({ me }: { readonly me: Profile }) {
  const { wall } = useCloud()
  const { value: cases, failure, reload, update } = useRemote(wall.reported)
  if (failure) return <WallFailure text={failure} onRetry={reload} />
  if (!cases) return <WallWaiting />
  if (cases.length === 0) {
    return (
      <EmptyState icon="check" title="Nada para ler agora">
        As denúncias novas aparecem aqui.
      </EmptyState>
    )
  }
  const settle = (done: Reported, decision: Decision) => {
    update((items) => items.filter((item) => item !== done))
    if (decision !== 'manter' && done.alvo === 'intencao') wallStore.change(me.id, (current) => withoutIntention(current, done.id))
  }
  return (
    <ul className="wall-cases">
      {cases.map((item) => (
        <Case key={`${item.alvo}:${item.id}`} item={item} onDecided={(decision) => settle(item, decision)} />
      ))}
    </ul>
  )
}

function OnlyModerators() {
  return (
    <EmptyState icon="chave" title="Só para quem cuida do mural">
      Para avisar de algo que não devia estar no mural, use "Denunciar" nos três pontos do pedido.
    </EmptyState>
  )
}

export function ModerationScreen() {
  return (
    <WallDoor title={TITLE}>
      {(me) => (
        <div className="page wall-page">
          <PageHeader showBack title={TITLE} intro={me.modera ? 'O que tem mais denúncias vem primeiro.' : undefined} />
          {me.modera ? <Cases me={me} /> : <OnlyModerators />}
          <WallNotice />
        </div>
      )}
    </WallDoor>
  )
}
