import { describe, expect, it } from 'vitest'
import manager from '../../node_modules/@capacitor/local-notifications/android/src/main/kotlin/com/capacitorjs/plugins/localnotifications/LocalNotificationManager.kt?raw'
import { remindersFor } from '../parish/reminders'
import { routineReminders } from '../routine/reminders'
import { DEFAULT_ROUTINE, switchMoment } from '../storage/routine'
import { ALL_IDS, applyReminders } from './schedule'

const MASS = remindersFor({ nome: 'São José', missas: [{ dia: 0, hora: '07:00' }, { dia: 0, hora: '19:30' }], lembrar: true })
const NIGHT = routineReminders(switchMoment(DEFAULT_ROUTINE, 'noite', true), '2027-01-05', new Date(2027, 0, 5, 8))
const CLEARED = `cancela ${ALL_IDS.length}`

function fakeNotifier(display: 'granted' | 'denied') {
  const calls: string[] = []
  const scheduled: unknown[] = []
  const permission = async () => ({ display })
  return {
    calls,
    scheduled,
    notifier: {
      checkPermissions: permission,
      requestPermissions: permission,
      createChannel: async ({ id }: { id: string }) => void calls.push(`canal ${id}`),
      cancel: async ({ notifications }: { notifications: readonly { id: number }[] }) => void calls.push(`cancela ${notifications.length}`),
      schedule: async (options: { notifications: readonly unknown[] }) => {
        calls.push(`marca ${options.notifications.length}`)
        scheduled.push(...options.notifications)
        return { notifications: [] }
      },
    },
  }
}

describe('marcar os lembretes no Android', () => {
  it('nenhum código serve para dois lembretes', () => {
    expect(new Set(ALL_IDS).size).toBe(ALL_IDS.length)
  })

  it('limpa os antigos e marca a Missa toda semana, sem alarme exato', async () => {
    const { calls, scheduled, notifier } = fakeNotifier('granted')
    await applyReminders(notifier, MASS)
    expect(calls).toEqual([CLEARED, 'canal missa', 'marca 2'])
    expect(scheduled[1]).toMatchObject({ isExactNotification: false, schedule: { on: { weekday: 1, hour: 17, minute: 30 }, allowWhileIdle: true }, extra: { abre: 'missa' } })
  })

  it('marca a oração no dia certo, com o mês contado do zero, como o Android faz', async () => {
    const { calls, scheduled, notifier } = fakeNotifier('granted')
    await applyReminders(notifier, [...MASS, ...NIGHT])
    expect(calls).toEqual([CLEARED, 'canal missa', 'canal rotina', `marca ${MASS.length + NIGHT.length}`])
    expect(scheduled[MASS.length]).toMatchObject({ channelId: 'rotina', schedule: { on: { year: 2027, month: 0, day: 5, hour: 22, minute: 0, second: 0 }, allowWhileIdle: false }, extra: { abre: 'noite' } })
  })

  it('o plugin instalado tem a correção que entrega a oração em até dez minutos', () => {
    expect(manager).toContain('setWindow(AlarmManager.RTC_WAKEUP, trigger, 10 * 60 * 1000L, pendingIntent)')
  })

  it('discreto, não fala de Missa nem de oração', async () => {
    const { scheduled, notifier } = fakeNotifier('granted')
    await applyReminders(notifier, [...MASS, ...NIGHT], true)
    expect(new Set(scheduled.map((item) => JSON.stringify([(item as { title: string }).title, (item as { body: string }).body])))).toEqual(new Set(['["Um momento para você","Abra quando puder."]']))
  })

  it('sem permissão ou sem lembrete, só limpa', async () => {
    const denied = fakeNotifier('denied')
    await applyReminders(denied.notifier, MASS)
    const off = fakeNotifier('granted')
    await applyReminders(off.notifier, [])
    expect([denied.calls, off.calls]).toEqual([[CLEARED], [CLEARED]])
  })
})
