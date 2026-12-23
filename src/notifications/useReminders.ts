import { useEffect, useRef } from 'react'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import type { Page } from '../navigation/routes'
import { remindersFor } from '../parish/reminders'
import { reminderPage, routineReminders } from '../routine/reminders'
import type { Parish } from '../storage/parish'
import type { Routine } from '../storage/routine'
import { onReminderTap, syncReminders } from './schedule'

interface Options {
  readonly parish: Parish
  readonly routine: Routine
  readonly todayKey: string
  readonly onOpen: (page: Page) => void
}

export function useReminders({ parish, routine, todayKey, onOpen }: Options): void {
  const { nome, missas, lembrar } = parish

  useEffect(() => {
    const ofMass = remindersFor({ nome, missas, lembrar })
    void syncReminders([...ofMass, ...routineReminders(routine, todayKey)], routine.discreto)
  }, [nome, missas, lembrar, routine, todayKey])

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
