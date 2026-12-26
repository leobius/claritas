import { useEffect, useEffectEvent } from 'react'
import { TOO_YOUNG } from '../../account/texts'
import { useCloud } from '../../cloud/client'
import { EnterAgain } from './EnterAgain'
import { useErasing } from './useErasing'

export function TooYoung({ onDone }: { readonly onDone: () => void }) {
  const { session, account } = useCloud()
  const { isBusy, failure, mustEnter, erase } = useErasing()
  const isInside = session.status !== 'fora'
  const isAsking = isInside && mustEnter

  const eraseLogin = useEffectEvent(() => {
    if (isInside && !mustEnter) void erase()
  })
  useEffect(() => eraseLogin(), [])

  const goWithout = async () => {
    if (isBusy) return
    if (isInside && (await erase()) !== null) await account.leave().catch((error: unknown) => console.error('Falha ao sair da conta', error))
    onDone()
  }

  return (
    <div className="account-form">
      {TOO_YOUNG.paragrafos.map((paragraph) => (
        <p key={paragraph} className="account-lead">
          {paragraph}
        </p>
      ))}
      <button type="button" className="button primary big wide" aria-disabled={isBusy} onClick={() => void goWithout()}>
        Continuar sem conta
      </button>
      <p className="only-heard" role="status">
        {isAsking && `${TOO_YOUNG.falta}.`}
      </p>
      {isAsking && (
        <section className="panel">
          <h2 className="panel-title">{TOO_YOUNG.falta}</h2>
          <EnterAgain isBusy={isBusy} failure={failure} onEnter={(again) => void erase(again)} />
        </section>
      )}
      {!isAsking && (
        <p className="account-error" role="alert">
          {failure?.text}
        </p>
      )}
    </div>
  )
}
