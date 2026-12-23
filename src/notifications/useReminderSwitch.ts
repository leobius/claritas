import { useEffect, useState } from 'react'
import { askToRemind, canRemind } from './schedule'

export const BLOCKED = 'As notificações da Claritas estão desligadas neste celular. Ligue nas configurações do aparelho para o lembrete chegar.'

interface ReminderSwitch {
  readonly blocked: boolean
  readonly change: (isOn: boolean, apply: (isOn: boolean) => void) => Promise<void>
}

export function useReminderSwitch(isAnyOn: boolean): ReminderSwitch {
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    if (!isAnyOn) return
    let isCurrent = true
    void canRemind().then((allowed) => isCurrent && setBlocked(!allowed))
    return () => {
      isCurrent = false
    }
  }, [isAnyOn])

  const change = async (isOn: boolean, apply: (isOn: boolean) => void) => {
    if (!isOn) {
      setBlocked(false)
      apply(false)
      return
    }
    const allowed = await askToRemind()
    setBlocked(!allowed)
    if (allowed) apply(true)
  }

  return { blocked, change }
}
