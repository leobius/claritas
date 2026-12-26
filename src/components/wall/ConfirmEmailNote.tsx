import { useApp } from '../../app/context'
import { CONFIRM_EMAIL_FIRST } from '../../wall/texts'

export function ConfirmEmailNote() {
  const { open } = useApp()
  return (
    <div className="wall-suspended wall-confirm">
      <p>{CONFIRM_EMAIL_FIRST}</p>
      <button type="button" className="button secondary" onClick={() => open({ kind: 'conta' })}>
        Abrir Sua conta
      </button>
    </div>
  )
}
