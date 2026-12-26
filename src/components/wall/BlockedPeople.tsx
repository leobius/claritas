import { useState } from 'react'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { failureText } from '../../wall/failures'
import { askedWhen } from '../../wall/words'
import { Sheet } from '../ui/Sheet'
import { leaveItem } from './leaveItem'
import { useRemote } from './useRemote'
import { WallWaiting } from './WallWaiting'

function BlockedList({ onClose }: { readonly onClose: () => void }) {
  const { todayKey } = useApp()
  const { wall } = useCloud()
  const { value: blocks, failure, update } = useRemote(wall.blocks)
  const [unblockFailure, setUnblockFailure] = useState('')
  const unblock = async (id: string, button: Element) => {
    setUnblockFailure('')
    try {
      await wall.unblock(id)
      leaveItem(button, () => update((items) => items.filter((item) => item.id !== id)))
    } catch (error) {
      setUnblockFailure(failureText(error, 'desbloquear'))
    }
  }
  return (
    <Sheet title="Bloqueados e escondidos" onClose={onClose}>
      {!blocks && !failure && <WallWaiting />}
      {blocks?.length === 0 && <p className="wall-sheet-text">Você não bloqueou ninguém nem escondeu pedidos.</p>}
      <ul className="wall-blocks">
        {blocks?.map(({ id, nome, desde }) => (
          <li key={id}>
            <span>
              {nome ?? 'Um pedido sem nome'}
              <small>{askedWhen(desde, todayKey)}</small>
            </span>
            <button type="button" className="button secondary small" aria-label={nome ? `Desbloquear ${nome}` : 'Mostrar de novo um pedido sem nome'} onClick={(event) => void unblock(id, event.currentTarget)}>
              {nome ? 'Desbloquear' : 'Mostrar de novo'}
            </button>
          </li>
        ))}
      </ul>
      <p className="wall-failure" role="alert">{failure || unblockFailure}</p>
    </Sheet>
  )
}

export function BlockedPeople() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <button type="button" className="button secondary wall-more" onClick={() => setIsOpen(true)}>
        Bloqueados e escondidos
      </button>
      {isOpen && <BlockedList onClose={() => setIsOpen(false)} />}
    </>
  )
}
