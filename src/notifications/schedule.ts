import type { LocalNotificationSchema, LocalNotificationsPlugin, ScheduleOn } from '@capacitor/local-notifications'
import { DECADE_IDS } from '../livingRosary/reminders'
import { REMINDER_IDS } from '../parish/reminders'
import { ROUTINE_IDS } from '../routine/reminders'
import { APPOINTMENT_IDS } from '../together/reminders'
import type { Reminder } from './types'

type Notifier = Pick<LocalNotificationsPlugin, 'checkPermissions' | 'requestPermissions' | 'createChannel' | 'cancel' | 'schedule'>

export const ALL_IDS: readonly number[] = [...REMINDER_IDS, ...ROUTINE_IDS, ...APPOINTMENT_IDS, ...DECADE_IDS]

const HIGH = 4
const NORMAL = 3

const CHANNELS = {
  missa: { id: 'missa', name: 'Lembrete da Santa Missa', description: 'Avisa antes da Missa que você escolheu.', importance: HIGH },
  rotina: { id: 'rotina', name: 'Meu dia com Deus', description: 'Avisa na hora de rezar que você escolheu.', importance: NORMAL },
  junto: { id: 'junto', name: 'Rezar junto', description: 'Avisa do terço ou da Missa que você combinou com alguém.', importance: HIGH },
} as const

const DISCREET = { title: 'Um momento para você', body: 'Abra quando puder.' } as const

function androidMonth(month: number): number {
  return month - 1
}

function whenOf({ dia, data, hora, minuto }: Reminder): ScheduleOn {
  const time = { hour: hora, minute: minuto, second: 0 }
  if (data) return { year: data.ano, month: androidMonth(data.mes), day: data.dia, ...time }
  return dia === undefined ? time : { weekday: dia + 1, ...time }
}

function notificationOf(reminder: Reminder, isDiscreet: boolean): LocalNotificationSchema {
  const words = isDiscreet ? DISCREET : { title: reminder.titulo, body: reminder.texto }
  return {
    id: reminder.id,
    ...words,
    channelId: CHANNELS[reminder.canal].id,
    isExactNotification: false,
    schedule: { on: whenOf(reminder), allowWhileIdle: reminder.canal !== 'rotina' },
    extra: { abre: reminder.abre },
  }
}

export async function applyReminders(notifier: Notifier, reminders: readonly Reminder[], isDiscreet = false): Promise<void> {
  await notifier.cancel({ notifications: ALL_IDS.map((id) => ({ id })) })
  if (reminders.length === 0 || (await notifier.checkPermissions()).display !== 'granted') return
  const channels = new Set(reminders.map(({ canal }) => canal))
  for (const channel of channels) await notifier.createChannel(CHANNELS[channel])
  await notifier.schedule({ notifications: reminders.map((reminder) => notificationOf(reminder, isDiscreet)) })
}

async function notifier(): Promise<{ readonly plugin: LocalNotificationsPlugin } | undefined> {
  const { Capacitor } = await import('@capacitor/core')
  if (Capacitor.getPlatform() !== 'android') return undefined
  const { LocalNotifications } = await import('@capacitor/local-notifications')
  return { plugin: LocalNotifications }
}

let queue: Promise<void> = Promise.resolve()

export function syncReminders(reminders: readonly Reminder[], isDiscreet: boolean): Promise<void> {
  queue = queue
    .then(async () => {
      const holder = await notifier()
      if (holder) await applyReminders(holder.plugin, reminders, isDiscreet)
    })
    .catch((error: unknown) => console.error('Falha ao marcar os lembretes', error))
  return queue
}

export async function hasReminders(): Promise<boolean> {
  return (await notifier()) !== undefined
}

export async function canRemind(): Promise<boolean> {
  const holder = await notifier()
  return holder !== undefined && (await holder.plugin.checkPermissions()).display === 'granted'
}

export async function askToRemind(): Promise<boolean> {
  const holder = await notifier()
  return holder !== undefined && (await holder.plugin.requestPermissions()).display === 'granted'
}

export async function onReminderTap(handle: (target: unknown) => void): Promise<() => void> {
  const holder = await notifier()
  if (!holder) return () => undefined
  const listener = await holder.plugin.addListener('localNotificationActionPerformed', ({ actionId, notification }) => {
    if (actionId === 'tap') handle(notification.extra?.abre)
  })
  return () => void listener.remove()
}
