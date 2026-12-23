import { useEffect, useState } from 'react'
import { useApp } from '../../app/context'
import { askToRemind, canRemind } from '../../parish/schedule'
import { setReminder } from '../../storage/parish'

const BLOCKED = 'As notificações da Claritas estão desligadas neste celular. Ligue nas configurações do aparelho para o lembrete chegar.'

export function MassReminder() {
  const { parish, updateParish } = useApp()
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    if (!parish.lembrar) return
    let isCurrent = true
    void canRemind().then((allowed) => isCurrent && setBlocked(!allowed))
    return () => {
      isCurrent = false
    }
  }, [parish.lembrar])

  const toggle = async () => {
    if (parish.lembrar) {
      setBlocked(false)
      updateParish((current) => setReminder(current, false))
      return
    }
    const allowed = await askToRemind()
    setBlocked(!allowed)
    if (allowed) updateParish((current) => setReminder(current, true))
  }

  return (
    <section className="parish-reminder">
      <div className="setting-row">
        <button type="button" role="switch" aria-checked={parish.lembrar} className="switch-row" onClick={() => void toggle()}>
          <span className="switch" aria-hidden="true" />
          <span className="setting-text">
            <strong>Lembrar da Missa</strong>
            <small>Umas duas horas antes. Se for cedo, na noite anterior.</small>
          </span>
        </button>
      </div>
      <p className="summary-note" role="status">
        {blocked && BLOCKED}
      </p>
    </section>
  )
}
