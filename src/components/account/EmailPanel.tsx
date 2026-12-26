import { useRef, useState } from 'react'
import { CONFIRM_EMAIL } from '../../account/texts'
import { useArrival } from '../../app/useArrival'
import { useCloud } from '../../cloud/client'
import { useAccountTask } from './useAccountTask'

function Confirmed() {
  const text = useRef<HTMLParagraphElement>(null)
  useArrival(() => text.current?.focus({ preventScroll: true }))
  return (
    <p ref={text} tabIndex={-1} className="panel">
      {CONFIRM_EMAIL.pronto}
    </p>
  )
}

export function EmailPanel() {
  const { session, account } = useCloud()
  const { isBusy, failure, run } = useAccountTask()
  const [wasMissing] = useState(!session.isEmailConfirmed)
  const [isSent, setIsSent] = useState(false)

  const sendAgain = async () => {
    setIsSent(false)
    setIsSent((await run(account.sendConfirmation)) === null)
  }

  if (session.isEmailConfirmed) return wasMissing && <Confirmed />
  return (
    <section className="panel account-notice">
      <h2 className="panel-title">{CONFIRM_EMAIL.titulo}</h2>
      <p>{CONFIRM_EMAIL.texto}</p>
      <div className="account-answers">
        <button type="button" className="button primary wide" aria-disabled={isBusy} onClick={() => void run(account.confirmEmail)}>
          Já confirmei
        </button>
        <button type="button" className="button secondary wide" aria-disabled={isBusy} onClick={() => void sendAgain()}>
          Mandar de novo
        </button>
      </div>
      <p className="account-hint" role="status">
        {isSent && !failure && CONFIRM_EMAIL.enviado}
      </p>
      <p className="account-error" role="alert">
        {failure?.text}
      </p>
    </section>
  )
}
