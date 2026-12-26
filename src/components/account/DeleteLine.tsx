import { useState } from 'react'
import { DELETE_TEXT, DELETION_PENDING } from '../../account/texts'
import { useCloud } from '../../cloud/client'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { AccountLine } from './AccountLine'
import { EnterAgain } from './EnterAgain'
import type { Erasing } from './useErasing'

export function DeleteLine({ isBusy, failure, mustEnter, erase }: Erasing) {
  const { session } = useCloud()
  const [isAsking, setIsAsking] = useState(false)
  const isPending = session.deletion !== null

  const confirm = () => {
    setIsAsking(false)
    void erase()
  }
  return (
    <AccountLine title="Apagar a conta" isOpen={isPending}>
      <p>{isPending ? DELETION_PENDING.texto : DELETE_TEXT}</p>
      {mustEnter ? (
        <EnterAgain takesFocus isBusy={isBusy} failure={failure} onEnter={(again) => void erase(again)} />
      ) : (
        <>
          <button type="button" className="button secondary small danger" aria-disabled={isBusy} onClick={() => (isPending ? void erase() : setIsAsking(true))}>
            {isBusy ? 'Apagando' : 'Apagar a conta'}
          </button>
          <p className="account-error" role="alert">
            {failure?.text}
          </p>
        </>
      )}
      <ConfirmDialog open={isAsking} title="Apagar a conta? Não dá para desfazer." confirmLabel="Apagar" onConfirm={confirm} onCancel={() => setIsAsking(false)} />
    </AccountLine>
  )
}
