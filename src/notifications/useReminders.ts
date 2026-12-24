import { useEffect, useRef } from 'react'
import { decadeReminders } from '../livingRosary/reminders'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import type { Page } from '../navigation/routes'
import { remindersFor } from '../parish/reminders'
import { reminderPage, routineReminders } from '../routine/reminders'
import type { Appointment } from '../storage/appointments'
import type { LivingRosary } from '../storage/livingRosary'
import type { Parish } from '../storage/parish'
import type { Routine } from '../storage/routine'
import { appointmentReminders } from '../together/reminders'
import { onReminderTap, syncReminders } from './schedule'

interface Options {
  readonly parish: Parish
  readonly routine: Routine
  readonly appointments: readonly Appointment[]
  readonly livingRosary: LivingRosary | null
  readonly todayKey: string
  readonly onOpen: (page: Page) => void
}

export function useReminders({ parish, routine, appointments, livingRosary, todayKey, onOpen }: Options): void {
  const { nome, missas, lembrar } = parish

  useEffect(() => {
    const ofMass = remindersFor({ nome, missas, lembrar })
    const ofOthers = [...appointmentReminders(appointments, new Date(), { missas, lembrar }), ...decadeReminders(livingRosary, todayKey)]
    void syncReminders([...ofMass, ...routineReminders(routine, todayKey), ...ofOthers], routine.discreto)
  }, [nome, missas, lembrar, routine, appointments, livingRosary, todayKey])

  const latest = useRef({ todayKey, onOpen })
  useEffect(() => {
    latest.current = { todayKey, onOpen }
  })

  useEffect(() => {
    const removal = onReminderTap((target) => {
      const { todayKey: today, onOpen: openPage } = latest.current
      const page = reminderPage(target, liturgicalDay(fromIsoKey(today)).season)
      if (page) openPage(page)
    })
    removal.catch((error: unknown) => console.error('Falha ao ouvir o toque no lembrete', error))
    return () => {
      void removal.then((remove) => remove()).catch(() => undefined)
    }
  }, [])
}
