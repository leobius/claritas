import { useRef, useState } from 'react'
import { useCloud } from '../../cloud/client'
import type { Author, ReportTarget } from '../../cloud/contract'
import { wallStore } from '../../wall/store'
import { Icon, type IconName } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { ConfirmSheet } from './ConfirmSheet'
import { leaveItem } from './leaveItem'
import { ReportForm } from './ReportForm'

export interface MenuTarget {
  readonly alvo: ReportTarget
  readonly id: string
  readonly isMine: boolean
  readonly autor: Author | null
}

export interface MenuAction {
  readonly icon: IconName
  readonly label: string
  readonly onChoose: () => void
}

const NAMELESS: Readonly<Record<ReportTarget, string>> = { intencao: 'alguém', comentario: 'quem pediu' }

type Step = 'fechado' | 'menu' | 'denunciar' | 'denunciado' | 'bloquear' | 'apagar'

interface Props {
  readonly target: MenuTarget
  readonly canModerate: boolean
  readonly extra?: readonly MenuAction[]
  readonly onGone: (authorId?: string) => void
}

const NAMES: Readonly<Record<ReportTarget, { readonly one: string; readonly title: string }>> = {
  intencao: { one: 'pedido', title: 'Pedido' },
  comentario: { one: 'comentário', title: 'Comentário' },
}

interface BlockWords {
  readonly label: string
  readonly title: string
  readonly text: string
  readonly confirm: string
  readonly done: string
}

function blockWords(autor: Author | null): BlockWords {
  if (!autor) {
    return {
      label: 'Esconder este pedido',
      title: 'Esconder este pedido?',
      text: 'Só você deixa de ver este pedido, e quem pediu não recebe aviso.',
      confirm: 'Esconder',
      done: 'Este pedido não aparece mais para você.',
    }
  }
  return {
    label: `Bloquear ${autor.nome}`,
    title: `Bloquear ${autor.nome}?`,
    text: `Você deixa de ver o que ${autor.nome} assina no mural, e ${autor.nome} deixa de ver o que você assina. Ninguém recebe aviso.`,
    confirm: 'Bloquear',
    done: `Você não vê mais o que ${autor.nome} assina no mural.`,
  }
}

function choicesFor({ alvo, isMine, autor }: MenuTarget, canModerate: boolean, go: (step: Step) => void): readonly MenuAction[] {
  if (isMine) return [{ icon: 'lixeira', label: 'Apagar', onChoose: () => go('apagar') }]
  const report: MenuAction = { icon: 'bandeira', label: 'Denunciar', onChoose: () => go('denunciar') }
  const block: MenuAction = { icon: 'bloquear', label: blockWords(autor).label, onChoose: () => go('bloquear') }
  const remove: MenuAction = { icon: 'lixeira', label: 'Tirar do mural', onChoose: () => go('apagar') }
  const canBlock = autor !== null || alvo === 'intencao'
  return [report, ...(canBlock ? [block] : []), ...(canModerate ? [remove] : [])]
}

interface MenuProps {
  readonly title: string
  readonly actions: readonly MenuAction[]
  readonly onClose: () => void
}

function Menu({ title, actions, onClose }: MenuProps) {
  return (
    <Sheet title={title} onClose={onClose}>
      <ul className="wall-choices">
        {actions.map(({ icon, label, onChoose }) => (
          <li key={label}>
            <button
              type="button"
              className="wall-choice"
              onClick={() => {
                onClose()
                onChoose()
              }}
            >
              <Icon name={icon} />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

function Reported({ name, onDone }: { readonly name: string; readonly onDone: () => void }) {
  return (
    <Sheet title="Denúncia enviada" onClose={onDone}>
      <p className="wall-sheet-text">Quem cuida do mural vai ler. Este {name} não aparece mais para você.</p>
      <button type="button" className="button primary big wide" onClick={onDone}>
        Entendi
      </button>
    </Sheet>
  )
}

export function TargetMenu({ target, canModerate, extra = [], onGone }: Props) {
  const { wall } = useCloud()
  const [step, setStep] = useState<Step>('fechado')
  const dots = useRef<HTMLButtonElement>(null)
  const { alvo, id, isMine, autor } = target
  const { one, title } = NAMES[alvo]
  const words = blockWords(autor)
  const close = () => setStep('fechado')
  const finish = (notice: string, authorId?: string) => {
    leaveItem(dots.current, () => {
      close()
      wallStore.tell(notice)
      onGone(authorId)
    })
  }
  return (
    <>
      <button ref={dots} type="button" className="wall-round wall-dots" aria-label={`Mais opções deste ${one}`} aria-haspopup="dialog" onClick={() => setStep('menu')}>
        <Icon name="pontos" />
      </button>
      {step === 'menu' && <Menu title={isMine ? `Seu ${one}` : `${title} de ${autor?.nome ?? NAMELESS[alvo]}`} actions={[...extra, ...choicesFor(target, canModerate, setStep)]} onClose={close} />}
      {step === 'denunciar' && (
        <Sheet title={`Denunciar este ${one}`} onClose={close}>
          <ReportForm alvo={alvo} id={id} onSent={() => setStep('denunciado')} />
        </Sheet>
      )}
      {step === 'denunciado' && <Reported name={one} onDone={() => finish('')} />}
      {step === 'bloquear' && (
        <ConfirmSheet
          title={words.title}
          text={words.text}
          confirmLabel={words.confirm}
          task="bloquear"
          work={() => wall.block({ alvo, id })}
          onDone={() => finish(words.done, autor?.id)}
          onClose={close}
        />
      )}
      {step === 'apagar' && (
        <ConfirmSheet
          title={isMine ? `Apagar este ${one}?` : `Tirar este ${one} do mural?`}
          text="Ele some para todos, e não dá para trazer de volta."
          confirmLabel={isMine ? 'Apagar' : 'Tirar'}
          task="apagar"
          work={() => (alvo === 'intencao' ? wall.removeIntention(id) : wall.removeComment(id))}
          onDone={() => finish(`O ${one} saiu do mural.`)}
          onClose={close}
        />
      )}
    </>
  )
}
