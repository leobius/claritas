import { useState } from 'react'
import { useApp } from '../app/context'
import { askToRemind } from '../notifications/schedule'
import { BLOCKED } from '../notifications/useReminderSwitch'
import { addAppointment, type NewAppointment } from '../storage/appointments'
import { reminderPromise } from './reminders'

interface MakeAppointment {
  readonly status: string
  readonly make: (item: NewAppointment) => Promise<void>
}

export function useMakeAppointment(): MakeAppointment {
  const { updateAppointments } = useApp()
  const [status, setStatus] = useState('')
  const make = async (item: NewAppointment) => {
    const promise = reminderPromise(item)
    const isAllowed = promise === '' || (await askToRemind())
    updateAppointments((items) => [...addAppointment(items, item)])
    setStatus(['Combinado.', isAllowed ? promise : BLOCKED].filter(Boolean).join(' '))
  }
  return { status, make }
}
